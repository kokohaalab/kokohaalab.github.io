---
title: "I Gave an AI My Raw CT Scan Files and Got a 3D Model of My Own Chest"
date: 2026-12-17 16:05:00 +0900
categories: [AI, 실습]
tags: [CT, DICOM, 3D modeling, medical imaging, Claude, privacy, english]
description: A hospital CD, a chat with an AI, and a rotatable 3D model of my lungs, bones and organs. What I had to hand over, where it broke, and the mistake the AI caught in its own work.
image:
  path: /assets/img/posts/ct-3d/01-full-front.webp
  alt: A 3D model built from a CT scan, showing the rib cage with translucent lungs, heart, liver and spleen inside
---

> 한국어로 읽기: [내 CT 원본 파일로 AI에게 3D 인체 모형을 만들어 달라고 해 봤습니다](/posts/ct-to-3d-model/)
{: .prompt-tip }

A while back I had a chest CT scan. The hospital gave me a CD with the images on it, and it sat in a drawer ever since. Recently I zipped up the contents and handed them to an AI (Claude) in a regular chat window.

What came back was a web page with a 3D model I could spin around with my finger: translucent lungs, the airways branching inside them like a tree, the rib cage wrapped around everything, and later the heart, liver, spleen and kidneys.

This post is about the process, not my health. I'm leaving out anything about diagnoses, and I'm only sharing renders of the 3D model, never the scan slices or the files themselves.

![The finished 3D model seen from the front](/assets/img/posts/ct-3d/01-full-front.webp){: width="600" }
_The finished model, front view. White is bone, red is the heart and large vessels, brown is the liver, purple the spleen, green the kidneys, and the pale green blobs are gas in the stomach and bowel._

## What a CT scan actually is

A CT scanner spins an X-ray source around your body and produces hundreds of thin cross-section images. Think of a loaf of bread sliced very thin and laid out one slice at a time. Each slice looks like an ordinary grayscale picture, but stack them back up in order and you get the 3D shape of the loaf again. That restacking is all a 3D model is.

## First snag: the pictures on the CD weren't the real data

The CD had several folders. I first uploaded the folder that looked like "the images". The AI opened it and told me these were JPG screenshots of the hospital viewer, which aren't much use.

Here's the difference. Real CT data is stored as DICOM, the standard file format for medical imaging. A DICOM file doesn't just hold a gray picture. Every pixel carries a number for how dense the material is at that spot, measured in Hounsfield units (HU). Air is around -1000, water is 0, and bone is anywhere from a few hundred to over a thousand. With the original files you can separate air from flesh from bone by number instead of by eyeballing brightness.

A JPG screenshot throws those numbers away and keeps only brightness. It's a photo of a photo. When I uploaded the other folder, the AI confirmed that one was the real thing. Zipped, it was about 190MB.

If you want to try this yourself: when a hospital CD has several image folders, the one full of files with no extension (or a `.dcm` extension) is usually the original data. You don't need the bundled viewer program or the JPG folder.

## Step 1: lungs and airways

The lungs came first because they're the easy part. They're full of air, so their numbers are wildly different from everything around them. A single rule, "keep only pixels that are close to air", is enough to pull them out cleanly. The airways came out the same way.

The result was a single web page. On top, a 3D view you can drag to rotate and pinch to zoom. Below, the original slices with a slider to flip through them, and a translucent plane in the 3D view that moves to show where the current slice sits in the body. That plane turned out to be the most useful part. Looking at slices alone, I never knew where I was. With the plane, it was obvious.

![Translucent lungs with pink airways branching inside](/assets/img/posts/ct-3d/02-lung-airway.webp){: width="600" }
_Lungs and airways only. The windpipe comes down from the neck and splits into two, one branch for each lung._

![Lungs and airways rotated at an angle](/assets/img/posts/ct-3d/03-lung-airway-side.webp){: width="600" }
_Same thing, rotated with a finger drag._

![Airways only, with the lungs hidden](/assets/img/posts/ct-3d/04-airway-only.webp){: width="600" }
_Lungs hidden, airways only. This is why it's called the bronchial tree._

Most of the engineering effort went into file size, not anatomy. The raw data was 190MB, but the page had to fit under 16MB. So the AI reduced the number of tiny triangles that make up the 3D surfaces and compressed the slice images, which also keeps it smooth on a phone.

It was upfront about the limits too. This scan used 3mm slices, so the bread was cut fairly thick. When you stack thick slices, surfaces come out a bit stair-stepped, and if you zoom in you can see the layers.

## The AI got a measurement wrong, then caught it

Partway through, the AI flagged a mistake in its own work. DICOM files record how many millimeters each pixel represents. But the CD held several series from the same day, made for different purposes, and each had a different pixel spacing. The AI had been using the value from the wrong series, so every length it had measured so far was about 20% too large. It said so before I noticed anything and redid the numbers.

There was a second, similar catch. The lung series had been reconstructed tilted about 2 degrees relative to the others. When bones from a different series were added later, overlaying them naively would leave the lungs and ribs slightly misaligned. The AI lined the two up using the real-world coordinates stored in the files.

This was the part that stuck with me most. The output looked convincing the whole time. One wrong number underneath would have quietly skewed everything. It got caught here, but with work like this you want to keep asking "is this actually right?"

## Breaking it into steps

Once the lungs were done I got greedy and asked if it could do the bones and other organs too. The AI explained that difficulty varies a lot by tissue:

- Easy: bone. It's so dense it separates even more cleanly than the lungs. The body outline and gas in the gut are also easy.
- Hard: the heart, liver, spleen and kidneys. My scan was done without contrast (the dye injected to make vessels and organs stand out), so these organs all have similar numbers and their borders blur together.
- Not possible: the chambers inside the heart, small vessels, nerves. Without contrast there's simply no signal to separate them.

So instead of asking for everything at once, I asked for a plan. The AI split it into five steps: add bones, test-install an automatic organ segmentation tool, run it, merge everything into the viewer, and make a public version. I then said "do step 1", "do step 2" and so on. If something failed, I could just stop there.

## Step 2: bones

Bones came out as expected: ribs, spine, the breastbone, collarbones and shoulder blades. On first load you see the lungs sitting inside the rib cage. A translucent body outline and gut gas were added too, and every layer has a toggle button.

![Bones only, viewed at an angle](/assets/img/posts/ct-3d/05-bone-angle.webp){: width="600" }
_Bones only, at an angle. You can see the ribs curve from the spine in back around to the breastbone in front._

![Back view showing the spine and shoulder blades](/assets/img/posts/ct-3d/08-back.webp){: width="600" }
_From behind: the spine and the wing-shaped shoulder blades, with the kidneys and spleen showing through the ribs._

![Translucent body outline over the skeleton](/assets/img/posts/ct-3d/07-body.webp){: width="600" }
_With the body outline on. The scan only covers the neck down to the upper abdomen, so it looks like a cylinder with the ends cut off._

One small detail I liked: the slice view labels "patient right" and "patient left", but those labels stop making sense once you rotate the 3D view. So they hide while you're rotating and come back when you hit "front view".

## Step 3: out of memory

For the organs, the plan was TotalSegmentator, an open-source AI tool that takes a CT scan and automatically labels around 100 structures. It installed fine and the model weights downloaded, but the moment it ran, it crashed.

The cause was memory. The AI was working in a small sandbox with about 4GB of RAM and a single CPU, and this model alone needs over 2GB while running. Add the program's own overhead and it went past 4GB. Feeding it a small chunk of the scan didn't help, and neither did a different approach. The AI said plainly that this wasn't a settings problem and stopped.

## Plan B: carving organs out by density rules

It offered three options: stop here, carve the organs out roughly with density rules, or run the real tool on my own PC later. I was out of the house, so I picked the second.

The idea: first measure the actual numbers for each organ. The liver reads a little higher, the heart and spleen a bit lower, the kidneys lower still, each in a narrow band. Keep the pixels in each band, then filter by position to throw out muscle stuck to the body wall or bones.

It didn't work on the first try. When the AI painted the carved shapes back over the slices to check, the spleen had leaked into the back muscles, the heart had eaten the top of the liver, and the kidneys had spread into the bowel. It took two rounds of fixes to get the heart and large vessels (red), liver (brown), spleen (purple) and kidneys (green) into the viewer. Only the top half of the kidneys is there, because that's where the scan ends.

![Organs only, with bones and lungs hidden](/assets/img/posts/ct-3d/06-organs.webp){: width="600" }
_Organs only. The heart and large vessels on top, the big brown mass below is the liver. More on its lumpy surface below._

Good enough to look at, not accurate. The bumpy liver surface isn't its real shape. The liver and the muscles on the side of the body have nearly the same density, so the border got cut roughly. The AI was clear that if I want proper organ shapes, running the real tool on my own machine is the way to go.

## 3D makes organs look bigger than they are

My first reaction to the finished model was "my liver is huge" and "my heart is huge". The AI said both were tricks of the 3D view.

- The liver is the largest organ in the body to begin with, and seen from the front it covers the whole upper abdomen. The rough carving also stuck some muscle onto it.
- The red blob isn't just the heart. The aorta and other big vessels are attached, and with the lungs translucent, a solid red mass in the middle of the chest stands out even more.

Doctors don't judge heart size by eye. They use fixed measurements, like the ratio of the heart's widest point to the inside width of the chest. What a model looks like and how big something actually is can be two different things.

At one point, flipping through slices, I was startled by a round mass next to the liver full of little black holes. According to the AI, that was the stomach, not the liver, and the black dots were air bubbles mixed in with food. That's what a stomach looks like if you've eaten before the scan.

## Takeaways

Doing this from scratch by hand, learning the file format, separating the lungs, building surfaces, and shrinking it all to run in a browser, would take a person days. Here it took a handful of messages. The techniques themselves aren't new, though. Splitting tissue by density and building surfaces from it is decades-old standard practice, and it's built into hospital imaging software. What's new is that a regular person can get it done by asking in plain language.

Three things if you want to try it:

1. This is not a diagnosis. The AI said from the start that it can't read scans in any clinical sense, and that's a radiologist's job. If something looks odd in your model, don't draw your own conclusions. Ask at your next appointment.
2. CT files contain personal data. Besides the images, DICOM files store your name, date of birth, hospital and scan date. Think about that before uploading them anywhere or sharing what you make. For this post I'm only showing 3D renders, not the slices or the files.
3. There's a free way to do it properly. 3D Slicer is free software, and with the TotalSegmentator extension it can reportedly segment organs automatically on a PC with around 16GB of RAM, even without a graphics card. I haven't tried it yet. If I do, I'll write a follow-up.
