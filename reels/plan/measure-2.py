import torch, json, torch.nn.functional as F
from transformers import AutoTokenizer, AutoModel, AutoModelForCausalLM
out={}
gt=AutoTokenizer.from_pretrained("gpt2"); g=AutoModelForCausalLM.from_pretrained("gpt2").eval()
def greedy(p,n=12):
    e=gt(p,return_tensors="pt"); o=g.generate(**e,do_sample=False,max_new_tokens=n,pad_token_id=50256); return gt.decode(o[0][e.input_ids.shape[1]:]).strip()
out["hallucination_greedy"]={p:greedy(p) for p in ["The first Telugu person to walk on Mars was","The first person to walk on Mars was","The capital of Telangana is"]}
out["gpt2_params"]=sum(p.numel() for p in g.parameters())
bm=AutoModel.from_pretrained("bert-base-uncased"); out["bert_params"]=sum(p.numel() for p in bm.parameters())
W=json.load(open("/home/user/sortnow-learn/reels/embeddings/transcript-take1.json"))
words=[w[2] if isinstance(w,list) else w.get("word") for w in (W if isinstance(W,list) else W.get("words",W))]
txt=" ".join(str(x).strip() for x in words)
out["embeddings_reel_words"]=len(txt.split()); out["embeddings_reel_gpt2_tokens"]=len(gt(txt).input_ids)
# RAG demo with the multilingual mpnet model used in reel #2
tk=AutoTokenizer.from_pretrained("sentence-transformers/paraphrase-multilingual-mpnet-base-v2"); m=AutoModel.from_pretrained("sentence-transformers/paraphrase-multilingual-mpnet-base-v2").eval()
def emb(s):
    e=tk(s,return_tensors="pt",padding=True); h=m(**e).last_hidden_state; a=e.attention_mask.unsqueeze(-1); return (h*a).sum(1)/a.sum(1)
notes=["DBMS exam is on Monday at 10am in room 204.","Bring two passport photos for the ID card.","Python lab record must be submitted by Friday."]
q="When is my database exam?"
N=emb(notes); Q=emb([q])
out["rag"]={"question":q,"scores":{n:round(F.cosine_similarity(Q,N[i:i+1]).item(),2) for i,n in enumerate(notes)}}
json.dump(out,open("/tmp/claude-0/s/125770469795/scratchpad/meas/out2.json","w"),ensure_ascii=False,indent=1); print(json.dumps(out,ensure_ascii=False,indent=1))
