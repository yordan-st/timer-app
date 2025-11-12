# Timers

The task is to create dashboard where you can start a timer.

NOTE: Please don't use AI. It's for your benefit.
Ask for help if you stuck.

Requirements:

- By default, start with empty dashboard and "add timer" button.
- New item is added on "add timer"
- New item has 1 minute value by default
- You must not change code in Dashboard.viewModel.ts
- Timer has 4 buttons:
  - Start/Stop
  - Reset
  - Delete
- Timer has 2 fields:
  - minutes (min 0, max 59)
  - seconds (min 0, max 59)
- Time can't be edited after timer started. To be edited, timer must be reset.
- User can set time in two fields - minutes & seconds.
- After clock expiered timer switch color
- You must use Brandi container to host your app logic
- You must use Mobx for reactivity

Bonus:

- Add real sound notification once one of the timer stops
