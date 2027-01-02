# Photo stills for the Embeddings reel

**Made for free with an open model, not Higgsfield.** SDXL-Turbo (Stability AI, from Hugging Face) ran on this machine's CPU, about 6 s per image. Two candidates per shot; the picks are in `shots/`:

- `shots/biryani.jpg`: copper handi of dum biryani. Soft steam and a slow push-in are added in the animation.
- `shots/pulao.jpg`: plate of vegetable pulao, same warm light.
- `shots/laptop.jpg`: laptop on a coaching-centre desk, students blurred behind.

Checked: no readable text, signs or logos. All text in the reel is overlay.

---

*Original Higgsfield plan, kept for reference (not used):*

# Higgsfield shots for the Embeddings reel (for approval, nothing generated yet)

All shots are photorealistic and original: no readable text, signs, logos or brand names in the footage. All text goes in as overlays. The meaning map stays clean and minimal (our own animation), and the mother-and-child frame stays illustrated.

The street shot is dropped: the opening is now pastel word cards, like the Tokens reel.

Workflow: first a still keyframe (to check the look cheaply), then animate only the two shots that move.

| # | Shot | Where it's used | What gets generated | Model | Credits |
|---|---|---|---|---|---|
| 2 | Biryani handi, steam | 9.4–12.7 s card + the round biryani cut-out on the map | 16:9 still, then a 5 s 1080p video (no audio) | nano_banana_3 · happy_wan | 0.75 + 20 |
| 3 | Pulao plate, same light | round cut-out on the map | 1:1 still | nano_banana_3 | 0.75 |
| 4 | Laptop on a coaching-centre desk | round cut-out on the map | 1:1 still | nano_banana_3 | 0.75 |
| | **Total** | | | | **≈ 22.25 credits** |

Your Higgsfield balance is **0 credits** (free plan), so credits are needed before generating. Budget about 20 more if the video needs a retake.

## Prompts

**2a. Biryani still (16:9)**
> Photorealistic close-up of Hyderabadi dum biryani in a copper handi with the lid just lifted, thick steam rising. Saffron-tinted and white long-grain rice, fried onions, mint leaves, a piece of chicken. Dark wooden table, warm golden-hour side light from a window, shallow depth of field, 85mm food photography, rich warm tones. No text, no logos, no hands.

**2b. Biryani motion (5 s, from the still)**
> Steam curls slowly up from the handi; a very slow push-in; light shimmers on the copper; everything else stays still. One continuous shot, no cuts.

**3. Pulao still (1:1)**
> Photorealistic three-quarter view of a plate of vegetable pulao (fluffy long-grain rice with green peas, carrots and whole spices) on a steel plate on the same dark wooden table, the same warm golden-hour window light as the biryani shot, shallow depth of field, 85mm food photography. No text, no logos.

**4. Laptop still (1:1)**
> Photorealistic open laptop on a crowded wooden desk in a busy computer-coaching classroom in Hyderabad. Rows of students softly blurred behind it; notebooks and a steel water bottle beside it. The screen shows soft abstract blue shapes with no readable characters. Warm evening tube-light mixed with window light, shallow depth of field, 35mm. No logo on the laptop, no readable text anywhere.

## How they go in
- The biryani video is split into frames and placed exactly where the stand-ins are now, with the same timings.
- The three round map cut-outs are cropped from stills 2a, 3 and 4.
- I check every frame for garbled text or AI artifacts (hands, faces, warped autos) before using it; any bad shot gets regenerated or cut.
