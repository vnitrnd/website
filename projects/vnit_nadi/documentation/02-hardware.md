# 2. Hardware

![How the device is layered, from the case down to the wrist](assets/layers.svg)

The device is a stack of four layers: the 3D-printed case, the PCB with the ESP32-C3 on one side and the sensors on the other, the silicone layer with funnels, and the skin.

## Pressure sensors

Three **MPS20N0040D-S** pressure sensors are mounted in a row on the PCB, with their nozzles facing the skin. The spacing matches the three finger positions along the radial artery, so each sensor sits over one position: Vata, Pitta or Kapha.

## Analog-to-digital converters

Each sensor has its own **HX710B** 24-bit ADC placed right next to it on the board. Using one ADC per sensor means all three channels are read at the same time, without switching between them.

## Microcontroller

An **ESP32-C3 SuperMini** is soldered on the other side of the PCB. It reads the three ADCs and sends the raw values to the web app. It connects to the computer over **USB serial** or **Bluetooth Low Energy (BLE)**. The device is powered only through its USB-C port, including when it is connected over BLE.

![Custom PCB, both sides: ESP32-C3 SuperMini (top) and the sensor side with three MPS20N0040D-S sensors and HX710B ADCs (bottom)](assets/pcb-both-sides.jpg)

## Silicone funnels

The sensor nozzles are small, so a nozzle pressed directly on the skin would only pick up the pulse from a tiny spot. To fix this, a silicone layer sits between the PCB and the skin. It is **cast in a 3D-printed mould** and has three cone-shaped funnels:

- The wide end of each funnel rests on the skin and collects the pressure from a larger area.
- The narrow end leads to a small hole over the sensor nozzle, channelling the pulse into it.
- The silicone is soft, so it keeps good contact with the wrist and is comfortable to wear.

The opening of the silicone is adjusted by the user while wearing the device, so the funnels line up over the artery.

## Case and strap

The electronics and silicone sit in a **3D-printed case** attached to a standard watch strap. The top of the case is marked **V, P and K** to show where each sensor is, and there is an opening for the USB-C port.

![All the parts laid out: PCB (both sides), silicone layer (inner side and skin side with funnels), and the case on its strap](assets/parts-flat-lay.jpg)

## Summary of parts

| Part | Quantity | Role |
|---|---|---|
| MPS20N0040D-S pressure sensor | 3 | Measures the pulse at one position |
| HX710B 24-bit ADC | 3 | Digitises one sensor's signal |
| ESP32-C3 SuperMini | 1 | Reads the ADCs, sends data over USB or BLE |
| Custom PCB | 1 | Holds the sensors, ADCs and ESP32-C3 |
| Silicone layer with funnels | 1 | Couples the skin to the sensor nozzles |
| 3D-printed case | 1 | Holds everything together |
| Watch strap | 1 | Keeps the device on the wrist |
