# VNIT Nadi

VNIT Nadi is a wrist-worn device for **Nadi Pariksha**, the traditional Ayurvedic pulse examination. A practitioner reads the radial pulse with three fingers, at the Vata, Pitta and Kapha positions. VNIT Nadi places a pressure sensor at each of those three positions, records the pulse waveforms at the same time, and shows them live in a web browser.

At this stage the device is used to **collect waveform data**. It does not analyse the pulse or make any diagnosis.

## At a glance

| Item | Details |
|---|---|
| Sensors | 3 × MPS20N0040D-S pressure sensors, one per position |
| ADC | 3 × HX710B, 24-bit, one per sensor |
| Controller | ESP32-C3 SuperMini |
| Pressure coupling | Silicone layer with three funnels, cast in a 3D-printed mould |
| Enclosure | 3D-printed case on a watch strap |
| Power | USB-C (powered from the USB connection in both USB and BLE modes) |
| Connection | USB serial or Bluetooth Low Energy (BLE) |
| Software | Browser web app: [vnitrnd.github.io/Patient_Monitor](https://vnitrnd.github.io/Patient_Monitor/) |
| Status | Working prototype, used for data collection; firmware is still being revised |

## How it works

1. The device is strapped on so the silicone funnels sit over the radial artery.
2. Each funnel collects the pulse from a patch of skin and channels it into one sensor nozzle.
3. Each sensor's signal is digitised by its own HX710B ADC.
4. The ESP32-C3 reads all three ADCs and sends the raw values to the web app.
5. The web app plots the three waveforms live, records them, and saves them with the patient's details.

## Try the web app

Open [vnitrnd.github.io/Patient_Monitor](https://vnitrnd.github.io/Patient_Monitor/) in Chrome or Edge on a computer. These browsers support the Web Serial and Web Bluetooth features the app uses to connect to the device. The **Replay** page works without the device, using a saved recording.

## What's in the documentation

1. **Project overview**: background, goals, current status and limitations.
2. **Hardware**: sensors, PCB, silicone funnels and case.
3. **Web app**: Record and Replay pages, and how to connect.
4. **How to record**: wearing the device and recording a pulse, step by step.
