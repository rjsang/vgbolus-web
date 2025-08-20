# VgBolus Web

A React TypeScript web application for calculating insulin bolus recommendations. This frontend provides an intuitive interface for the VgBolus calculation methods, designed for educational purposes in understanding insulin dosing calculations.

**⚠️ Important**: This is for educational/demonstration purposes only - never use for actual medical decisions.

## Features

- **Method A Calculator**: For high fat (>40g) and high protein (>25g) meals
- **Warsaw Method Calculator**: General protein/fat calculation
- Responsive design optimized for medical use
- Real-time calculation results
- Input validation and error handling
- Clean, accessible user interface

## Technology Stack

- **React 19** with TypeScript
- **React Router** for navigation
- **Axios** for API communication
- **CSS Modules** for styling
- **Node.js** and npm for development

## Quick Start

### Prerequisites

- Node.js 18+ and npm
- VgBolus Backend running on `http://localhost:8080`

### Installation and Setup

```bash
# Clone the repository
git clone git@github.com:rjsang/vgbolus-web.git
cd vgbolus-web

# Install dependencies
npm install

# Start development server
npm start
```

The application will open at `http://localhost:3000`

### Backend Integration

This frontend connects to the VgBolus Backend API. Ensure the backend is running:

```bash
# In a separate terminal, start the backend
cd ../vgbolus-backend
mvn spring-boot:run
```

## Available Scripts

### Development
```bash
npm start          # Start development server
npm test           # Run tests
npm run build      # Build for production
```

### Dependencies
```bash
npm install        # Install all dependencies
npm install <pkg>  # Add new dependency
```

## Application Structure

```
src/
├── components/           # Reusable UI components
│   ├── BolusResults.tsx     # Results display component
│   ├── Navigation.tsx       # Navigation bar
│   └── NutritionForm.tsx    # Input form component
├── pages/               # Route-specific pages
│   ├── HomePage.tsx         # Landing page
│   ├── BolusCalculatorPage.tsx    # Method A calculator
│   └── WarsawCalculatorPage.tsx   # Warsaw method calculator
├── services/            # API integration
│   └── api.ts              # HTTP client and API calls
├── types/               # TypeScript definitions
│   └── api.ts              # API request/response types
└── App.tsx              # Main application component
```

## Calculation Methods

### Method A (Dual Bolus)
**Best for:** High fat (>40g) and high protein (>25g) meals

**Input Fields:**
- Carbohydrates (g)
- Protein (g)  
- Fat (g)
- Carb-to-insulin ratio
- Correction factor
- Target blood glucose
- Current blood glucose

**Results:**
- Total insulin units
- Immediate insulin (for carbs + correction)
- Delayed insulin (for protein/fat)
- Delay timing

### Warsaw Method
**Best for:** General meals with moderate protein/fat

**Input Fields:**
- Carbohydrates (g)
- Protein (g)
- Fat (g)
- Carb-to-insulin ratio
- Correction factor
- Target blood glucose
- Current blood glucose

**Results:**
- Total insulin units
- Carbohydrate bolus
- Protein/fat bolus
- Correction bolus

## API Integration

The frontend communicates with the backend through these endpoints:

- `POST /api/bolus/calculate` - Method A calculations
- `POST /api/warsaw/calculate` - Warsaw method calculations

All calculations are performed server-side for accuracy and consistency.

## Responsive Design

The application is optimized for:
- Desktop browsers
- Tablet devices
- Mobile phones
- Accessibility standards

## Development Notes

- TypeScript enabled for type safety
- CSS Modules for scoped styling
- Axios for HTTP requests with error handling
- React Router for client-side navigation
- Form validation for user input

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test with the backend API
5. Submit a pull request

## Related Projects

- **[VgBolus Backend](https://github.com/rjsang/vgbolus-backend)** - Spring Boot REST API

## License

This project is for educational purposes only. Not intended for actual medical use.
