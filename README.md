# Luma

Plan memory cards and batteries for a camera shoot. Luma runs locally in a browser, with no installation, account or build step.

## Try it

Choose **Code → Download ZIP** on GitHub, extract the archive and open **index.html** in a browser. You can take that file offline. External reference and shop links need a connection.

Select a camera, then choose what you want to estimate.

| Mode | Question |
| --- | --- |
| Photo | How many files fit at this average file size? |
| Video | How long can I record at this bitrate? |
| Burst | How much data builds up while the camera writes to the card? |
| Battery | How much shooting can I plan for on a charge? |

For photos and video you can also enter a target and work backwards to a card size. Adjust the reserve to leave space unused.

## Worked example

At 400 Mb/s, the video stream uses 50 MB/s. A nominal 128 GB card holds 128,000 MB, giving 2,560 seconds (42 minutes 40 seconds) at a constant bitrate. With a 10% reserve that falls to 38 minutes 24 seconds. Recording for 40 minutes with that reserve calls for the next listed size, 256 GB.

## Limits

Luma uses decimal GB and planning estimates. Real file sizes, recording overhead, buffer limits, temperature and battery life vary. Check the camera manual and approved media for your recording mode. Peak card read speed does not tell you sustained write speed.

The optional UK shopping links use a static Park Cameras catalogue selection from 13 December 2026 and favour Lexar and SanDisk. Prices and availability are not checked. This is an independent project. Third-party names and marks belong to their respective owners.

## Development

All camera profiles, styles and application logic live in index.html. Search for the camera model or the functions result, needed and burstCalc. Run the checks with Node.js 20 or later from the project folder.

```sh
node --test test.mjs
```

To suggest a correction, open an issue with the camera, firmware, shooting mode, current result, expected result and a manufacturer reference or repeatable measurement. For a pull request, include a regression test for calculation changes and check the affected mode in a browser.

## Licence

MIT. See [LICENSE](LICENSE).
