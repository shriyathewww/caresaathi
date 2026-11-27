# CareSaathi

**Care that listens. Families that stay connected.**

CareSaathi is a voice-first healthcare companion prototype designed to help elderly people manage everyday health-related activities and help family caregivers stay informed.

It provides a simple interface for voice interaction, medication schedules, health readings, symptom journaling, and caregiver information.

## Features

### 1. Voice Assistant
- Voice-based interaction using the browser's Web Speech API.
- Supports English, Hindi, Tamil, Kannada, Malayalam, and Telugu.
- Provides rule-based responses to common health-related queries.
- Includes a text-based interaction fallback.

### 2. Health Dashboard
- Displays sample blood pressure, heart rate, and glucose readings.
- Shows a history of sample health readings.
- Saves dashboard data in browser local storage.

### 3. Medication Management
- View a daily medication schedule.
- Add medicines with dosage, time, and instructions.
- Confirm or undo medication confirmations.
- Saves medication information in browser local storage.

### 4. Symptom Journal
- Record symptoms and descriptions.
- Select a severity level: Mild, Moderate, or Severe.
- View and delete saved symptom entries.

### 5. Caregiver Dashboard
- View medication confirmation status.
- Review available health readings and symptom entries.
- View a daily care summary.
- Save an emergency contact number.
- Display emergency information, including India's emergency number 112.
- Demonstrate caregiver alerts and acknowledgements.

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | React framework |
| React 19 | User interface |
| TypeScript | Application development |
| Tailwind CSS 4 | Styling |
| Web Speech API | Browser-based voice recognition |
| Browser localStorage | Local data persistence |
| Docker | Application containerization |
| Docker Compose | Deployment and container management |

## Project Structure

```text
caresaathi/
├── app/
│   ├── components/
│   │   └── Navigation.tsx
│   ├── caregiver/
│   │   └── page.tsx
│   ├── health/
│   │   └── page.tsx
│   ├── medicines/
│   │   └── page.tsx
│   ├── symptoms/
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── public/
├── Dockerfile
├── docker-compose.yml
├── .dockerignore
├── package.json
├── package-lock.json
└── README.md
```

## Getting Started

### Prerequisites

For local development, install:

- Node.js 22 or a compatible supported version.
- npm.
- Git.

### 1. Clone the repository

```bash
git clone https://github.com/shriyathewww/caresaathi.git
```

### 2. Navigate to the project

```bash
cd caresaathi
```

### 3. Install dependencies

```bash
npm ci
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open the application

Visit:

```text
http://localhost:3000
```

The application should now be available in your browser.

## Docker Deployment

CareSaathi includes a Dockerfile and Docker Compose configuration to simplify deployment.

### Prerequisites

Install Docker with Docker Compose support.

### 1. Clone the repository

```bash
git clone https://github.com/shriyathewww/caresaathi.git
cd caresaathi
```

### 2. Build and start the application

```bash
docker compose up --build -d
```

This command builds the production image and starts the application in the background.

### 3. Check container status

```bash
docker compose ps
```

### 4. Access CareSaathi

Open:

```text
http://localhost:3000
```

### 5. View application logs

```bash
docker compose logs -f caresaathi
```

### 6. Stop the application

```bash
docker compose down
```

### Updating an existing deployment

To retrieve the latest code and rebuild the application:

```bash
git pull origin main
docker compose up --build -d
```

## Environment Configuration

The current prototype does not require API keys or external environment variables to start.

No `.env` file is required for the basic installation or Docker deployment.

## Browser Compatibility

Voice recognition depends on browser support for the Web Speech API and microphone permissions.

For the best experience, use a recent version of Google Chrome or Microsoft Edge and allow microphone access when prompted.

If voice recognition is unavailable, the application provides a text-based interaction fallback.

## Important Prototype Limitations

CareSaathi is a demonstration prototype and is not a clinically validated healthcare product.

- Health readings and medication schedules include sample data.
- Medication confirmations indicate user-reported confirmation, not verified consumption.
- Symptom entries are user-reported and are not medical diagnoses.
- Caregiver alerts are simulated; the prototype does not send real-time notifications.
- The emergency contact feature does not automatically call emergency services.
- Data is stored locally in the browser and is not synchronized to a cloud database.
- The application does not replace professional medical advice, diagnosis, or treatment.

Do not use sample readings or prototype responses to make medical decisions.

## Future Scope

Potential future improvements include:

- Secure user authentication and cloud data storage.
- Real-time caregiver notifications.
- Integration with compatible health-monitoring devices.
- More robust multilingual conversational AI.
- Improved accessibility and support for elderly users.
- Secure family and caregiver account linking.

## Repository

GitHub: https://github.com/shriyathewww/caresaathi

---

**CareSaathi © 2026**

*Care that listens. Families that stay connected.*# caresaathi
A voice-first healthcare companion for elderly people and their family caregivers.
