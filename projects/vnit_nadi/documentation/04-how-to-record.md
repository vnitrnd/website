# 4. How to Record

## What you need

- The VNIT Nadi device
- A USB-C cable (it powers the device for both USB serial and Bluetooth)
- A computer with **Chrome or Edge**

## Wearing the device

![The device worn on the wrist, with the funnels over the radial artery](assets/worn-on-wrist.jpg)

1. Ask the patient to sit comfortably at a table.
2. Find the radial artery: it runs just below the wrist crease, on the thumb side.
3. Put the device on so the **silicone funnels sit directly over the radial artery**. The **V** mark should be nearest the wrist crease, followed by **P** and then **K** towards the elbow.
4. Tighten the strap so the device is snug. Too loose gives a weak signal, and too tight can flatten the pulse.
5. Adjust the silicone opening if needed, so all three funnels rest on the artery.

## Positioning the arm and wrist

The patient holds the arm in the position shown below for the whole recording.

![Side view of the arm position: elbow on the table, forearm raised, palm open with fingertips touching the table](assets/arm-position.svg)

1. **Rest the elbow on the table.**
2. **Raise the forearm.**
3. **Open the palm and touch the fingertips to the table.**
4. Check that the forearm and the palm make an angle of about **100° to 120°** at the wrist.
5. Keep the arm still and relaxed.

If the waveforms look noisy once you are connected, **spread the fingers apart** or **change the angle between the forearm and the palm**. Either one usually makes the signal cleaner.

## Recording, step by step

The "How to record a pulse" video on the project's main page shows every step.

| Step | What to do |
|---|---|
| 1 | Open [the web app](https://vnitrnd.github.io/Patient_Monitor/) and click **Record**. |
| 2 | Enter the patient's details. |
| 3 | When all required details are filled in, the **Connect** button turns blue. Click it. |
| 4 | In the pop-up, select the device and click **Connect**. |
| 5 | Wait a few seconds for the waveforms to stabilise. |
| 6 | When the waveforms are steady, click **Record**. The timer shows the recording time. |
| 7 | When you have recorded enough, click **Stop**. |
| 8 | Click **Save**. |
| 9 | Choose a folder and click **Save** to store the recording as a JSON file. |

To look at a recording later, open the web app, click **Replay** and load the JSON file.

## Tips for a good recording

- Get the arm into position before you start. The elbow stays on the table for the whole recording.
- Ask the patient to stay still and not talk during the recording.
- Keep the USB cable slack, so it does not pull on the device.
- Check that all three charts show a clear, regular beat before you click Record. If one channel is flat or noisy, adjust the device's position.
- Record for at least 10 to 20 seconds, so there are enough beats to study.

## Troubleshooting

| Problem | Likely cause | What to do |
|---|---|---|
| Connect button stays grey | A required field is empty | Fill in name, doctor, date, age and sex |
| The device is not in the pop-up list | Cable not connected, or it is a charge-only cable | Reconnect, or try a different USB-C cable |
| Connect does nothing | Browser does not support Web Serial or Web Bluetooth | Use Chrome or Edge on a computer |
| One or more charts are flat | Funnel not over the artery | Reposition the funnels over Radial artery |
| Waveforms are noisy | Arm or hand position | Spread the fingers apart, or change the angle between the forearm and the palm |
| Waveforms jump around | Movement, or cable pulling | Ask the patient to keep still and support the cable |
