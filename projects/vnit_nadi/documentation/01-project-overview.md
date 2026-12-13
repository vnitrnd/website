# 1. Project Overview

## Background

In Nadi Pariksha, a practitioner places three fingers on the radial artery just below the wrist, on the thumb side. Each finger position is associated with one of the three doshas:

| Finger | Position | Dosha |
|---|---|---|
| Index | Nearest the wrist | Vata |
| Middle | Middle | Pitta |
| Ring | Farthest from the wrist | Kapha |

The reading depends on the practitioner's touch and experience, so it is hard to record, compare or share. A device that captures the pulse at all three positions at once can produce waveforms that can be stored, replayed and studied later.

## Goals

- Record the radial pulse at the Vata, Pitta and Kapha positions at the same time.
- Make the device wearable, like a watch, so it stays in place during a recording.
- Show the waveforms live, so the user can check placement and signal quality.
- Save each recording with the patient's details in an open format for later analysis.

## What was built

- **Wearable device**: three pressure sensors on a custom PCB, a silicone layer with funnels, and a 3D-printed case on a watch strap. See chapter 2, Hardware.
- **Web app**: a browser app to connect to the device, enter patient details, view live waveforms, record, save and replay. See chapter 3, Web App.
