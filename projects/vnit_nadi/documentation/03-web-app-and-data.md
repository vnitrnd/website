# 3. Web App

The web app runs in the browser at [vnitrnd.github.io/Patient_Monitor](https://vnitrnd.github.io/Patient_Monitor/). Nothing needs to be installed. It has two pages: **Record** and **Replay**.

## Browser support

The app connects to the device with the Web Serial API (USB) and the Web Bluetooth API (BLE). These work in **Chrome and Edge** on a computer. Firefox and Safari do not support them.

## Record page

### Patient details

Before connecting, the user fills in the patient's details:

| Field | Required |
|---|---|
| Patient name | Yes |
| Doctor name | Yes |
| Date | Yes |
| Age | Yes |
| Sex | Yes |
| Symptoms | No (chosen from a list of about 1,400 Ayurvedic terms) |
| Observation notes | No |

The **Connect** button turns blue and becomes active only after all the required fields are filled in.

### Connecting

The user picks **USB Serial** or **Bluetooth (BLE)** and clicks Connect. The browser then shows a list of devices to choose from.

- **USB serial** runs at 115200 baud.
- **BLE** uses the Nordic UART service.

### Live waveforms

Once connected, the app plots three charts, **Vata**, **Pitta** and **Kapha**, showing the last 250 samples of each.

- **Raw** view shows the values as they arrive.
- **Processed** view removes the slow baseline drift for display by subtracting the average of the visible window, which makes the pulse shape easier to see. This only changes the display, not the saved data.

When the patient's sex is set to Female, the app swaps the Vata and Kapha channels on screen. This follows the traditional convention of examining a woman's pulse on the left hand.

### Recording and saving

**Record** starts recording and the timer shows the elapsed time. **Stop** ends the recording, and **Save** downloads it as a JSON file named after the patient.

## Replay page

The Replay page opens a saved JSON file and plays the three waveforms back. The speed can be set from **0.1× to 5×**, and the chart can be exported as an image. It works without the device connected.
