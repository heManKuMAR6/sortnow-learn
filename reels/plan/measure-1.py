import torch, json, torch.nn.functional as F
from transformers import AutoTokenizer, AutoModel, AutoModelForCausalLM
torch.manual_seed(0); out={}
# 3 Attention: contextual "bank" vectors (bert-base-uncased)
tk=AutoTokenizer.from_pretrained("bert-base-uncased"); m=AutoModel.from_pretrained("bert-base-uncased",output_attentions=True).eval()
S={"river":"I sat on the river bank and watched the water.","money":"I went to the bank to deposit my salary.","loan":"The bank gave my father a home loan."}
V={};ATT={}
for k,s in S.items():
    e=tk(s,return_tensors="pt"); o=m(**e); toks=tk.convert_ids_to_tokens(e.input_ids[0]); i=toks.index("bank")
    V[k]=o.last_hidden_state[0,i]
    a=torch.stack(o.attentions)[-4:].mean((0,2))[0,i]  # last 4 layers, all heads, from 'bank'
    ATT[k]=sorted([(toks[j],round(a[j].item(),3)) for j in range(len(toks)) if toks[j] not in("[CLS]","[SEP]",".","bank")],key=lambda x:-x[1])[:4]
c=lambda a,b:round(F.cosine_similarity(V[a],V[b],0).item(),2)
out["attention"]={"river-money":c("river","money"),"money-loan":c("money","loan"),"river-loan":c("river","loan"),"top_words_bank_looks_at":ATT}
# 4 Prediction / 5 Temperature / 6 Hallucination / 7 context: gpt2
gt=AutoTokenizer.from_pretrained("gpt2"); g=AutoModelForCausalLM.from_pretrained("gpt2").eval()
def top(p,n=5,T=1.0):
    e=gt(p,return_tensors="pt"); lg=g(**e).logits[0,-1]/T; pr=lg.softmax(-1); v,i=pr.topk(n)
    return [(gt.decode(int(j)).strip(),round(x.item()*100,1)) for x,j in zip(v,i)]
out["prediction"]={p:top(p) for p in ["Hyderabad is famous for its","My mother made biryani for","Every student in Ameerpet wants a"]}
P="Hyderabad is famous for its"
out["temperature"]={str(T):top(P,5,T) for T in (0.2,1.0,2.0)}
samp={}
for T in (0.2,1.5):
    e=gt(P,return_tensors="pt"); r=[]
    for s in range(3):
        torch.manual_seed(s); o=g.generate(**e,do_sample=True,temperature=T,max_new_tokens=6,pad_token_id=50256); r.append(gt.decode(o[0][e.input_ids.shape[1]:]).strip())
    samp[str(T)]=r
out["temperature_samples"]=samp
out["hallucination"]={p:top(p,3) for p in ["The first person to walk on the Moon was","The first Telugu person to walk on Mars was"]}
out["context_window_gpt2_tokens"]=g.config.n_positions
json.dump(out,open("/tmp/claude-0/s/125770469795/scratchpad/meas/out1.json","w"),ensure_ascii=False,indent=1)
print(json.dumps(out,ensure_ascii=False,indent=1))
