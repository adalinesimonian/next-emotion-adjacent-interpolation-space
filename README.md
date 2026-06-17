# next-emotion-adjacent-interpolation-space

Reproduction for Next.js for a bug in the SWC emotion plugin that inserts an extra space between two adjacent template literal interpolations.

```bash
npm i
node --run dev
```

This is a `swc_emotion` bug. The fix from [swc-project/plugins#629](https://github.com/swc-project/plugins/pull/629) was released in `swc_emotion` v9. Next.js currently sets `swc_emotion = "4.0.0"`, so updating it to v9 should resolve the issue.
