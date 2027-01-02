# Measured numbers for the Embeddings reel

Model used on screen: **sentence-transformers/paraphrase-multilingual-mpnet-base-v2**, 768 numbers per word (ONNX quantized build), single words, mean pooling, cosine similarity. Measured in the Higgsfield sandbox.

| Pair | Similarity |
|---|---|
| biryani – pulao | 0.51 |
| biryani – laptop | 0.22 |
| biryani – phone | 0.24 |
| biryani – keyboard | 0.27 |
| అమ్మ – mother | 0.94 |
| అమ్మ – laptop | 0.07 |
| నాన్న – father | 0.94 |

## Why not the 384-number model (0.38 / 0.23 / 0.89)?
paraphrase-multilingual-MiniLM-L12-v2 reproduces those numbers (I got 0.38 / 0.23 / 0.88), but in that model **biryani–phone is 0.38 too**, so pulao is no closer to biryani than a phone is. The multilingual-e5 models were worse: they put biryani about as close to laptop as to pulao (~0.8 for everything). The mpnet model is the one where the claim in the voice holds: pulao is clearly closer to biryani than any tech word, and అమ్మ–mother is very close.

Results depend on the model; that's why the model is named on screen.
