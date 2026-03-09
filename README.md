# Mentora React Native App

This project is a simplified mobile version of the Mentora platform, demonstrating core product flows for Parents, Students, and Mentors. It was built using React Native and Expo as part of an assignment.

## Tech Stack

- **Framework:** React Native with Expo
- **Language:** TypeScript
- **Navigation:** React Navigation (`@react-navigation/native-stack`)
- **State Management:** React Context API
- **Data:** Local Mock JSON

## Project Structure

The project is organized to maintain a clean architecture, separation of concerns, and component reusability.

- `src/components/`: Contains reusable UI building blocks like `Button`, `Input`, `Card`, and `ListItem`.
- `src/context/`: Contains React Context providers (`AuthContext`, `DataContext`) for state management and simulated API interactions.
- `src/data/`: Houses the `mockDatabase.ts` file which serves as a simulated local JSON backend.
- `src/navigation/`: Configures React Navigation, including the root `AppNavigator` and role-specific navigators (`AuthNavigator`, `ParentNavigator`, `StudentNavigator`, `MentorNavigator`).
- `src/screens/`: Contains all screen components, grouped logically by user role (`auth`, `parent`, `student`, `mentor`).
- `src/types/`: Centralized TypeScript interfaces for application domain models (`User`, `Student`, `Lesson`, `Session`, etc.).

## How to Run

1. **Install Dependencies:**
   Navigate to the project directory and install the required NPM packages.

   ```bash
   npm install
   ```

2. **Start the Expo Development Server:**

   ```bash
   npx expo start
   ```

3. **Run on a Device/Emulator:**
   - **Web:** Press `w` in the terminal to open in a web browser.
   - **iOS:** Press `i` to open in the iOS Simulator (Requires Mac).
   - **Android:** Press `a` to open in an Android Emulator.
   - **Physical Device:** Install the "Expo Go" app on your smartphone and scan the QR code presented in the terminal.

## Testing User Flows (Mock Credentials)

To explore the different dashboards, use the following mock email addresses andpasswords:

- **Parent Flow:** `parent@test.com` Password: parent
  - Features: View assigned students, add a new student.
- **Student Flow:** `student@test.com` Password: student
  - Features: View enrolled lessons, select a lesson to view sessions, view session details.
- **Mentor Flow:** `mentor@test.com` Password: mentor
  - Features: View assigned students, select a student to navigate through their specific Lessons -> Sessions flow.

## Assumptions Made

- A dummy API delay is used during login to simulate a network request (`setTimeout` in AuthContext).
- For this prototype, newly created students via the Parent Dashboard are kept in memory and will reset if the app completely reloads (Hot Reloading preserves state).
- The "Mentor" flow reuses the screens from the "Student" flow to adhere to DRY principles, simply passing a `studentId` param to change whose data is being fetched.
