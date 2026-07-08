# Fitness Tracker Card - Elastic Slide

A React-integrated Card component utilizing a smooth Elastic Slide interaction transition, designed for Fitness Tracker interfaces.

## Features

- **Elastic Slide Interaction**: Smooth expand/collapse transitions with elastic feel
- **Dynamic Progress Tracking**: Visual progress bars with color-coded status
- **Responsive Design**: Adapts to all screen sizes
- **Customizable Props**: Flexible configuration for different use cases
- **EaseMotion Integration**: Uses EaseMotion CSS utility classes for animations
- **Fitness-Optimized**: Designed specifically for fitness tracker interfaces

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | `'Daily Activity'` | Card title displayed in header |
| `icon` | `string` | `'🏃'` | Emoji or icon for the card |
| `value` | `number` | `0` | Current value to display |
| `target` | `number` | `10000` | Target/goal value for progress calculation |
| `unit` | `string` | `'steps'` | Unit label for the value |
| `color` | `string` | `'#6366f1'` | Accent color for the card |
| `progress` | `number` | `0` | Override progress percentage (0-100) |
| `onCardClick` | `function` | `null` | Custom click handler function |
| `showDetails` | `boolean` | `true` | Whether to show expandable details section |
| `children` | `ReactNode` | `null` | Custom content for details section |

## Usage

### Basic Usage

```jsx
import FitnessTrackerCard from './FitnessTrackerCard';

function App() {
  return (
    <FitnessTrackerCard
      title="Daily Steps"
      icon="👟"
      value={7532}
      target={10000}
      unit="steps"
      color="#6366f1"
    />
  );
}
```

### With Custom Click Handler

```jsx
function App() {
  const handleCardClick = () => {
    console.log('Card clicked!');
    // Custom logic here
  };

  return (
    <FitnessTrackerCard
      title="Calories Burned"
      icon="🔥"
      value={1850}
      target={2500}
      unit="kcal"
      color="#ef4444"
      onCardClick={handleCardClick}
    />
  );
}
```

### With Custom Details Content

```jsx
function App() {
  return (
    <FitnessTrackerCard
      title="Active Minutes"
      icon="⏱️"
      value={45}
      target={60}
      unit="min"
      color="#10b981"
    >
      <div className="custom-details">
        <p>Weekly average: 52 min</p>
        <p>Best day: Monday (65 min)</p>
        <p>Streak: 5 days</p>
      </div>
    </FitnessTrackerCard>
  );
}
```

### Multiple Cards Grid

```jsx
function App() {
  return (
    <div className="fitness-grid">
      <FitnessTrackerCard
        title="Daily Steps"
        icon="👟"
        value={7532}
        target={10000}
        unit="steps"
        color="#6366f1"
      />
      <FitnessTrackerCard
        title="Calories Burned"
        icon="🔥"
        value={1850}
        target={2500}
        unit="kcal"
        color="#ef4444"
      />
      <FitnessTrackerCard
        title="Active Minutes"
        icon="⏱️"
        value={45}
        target={60}
        unit="min"
        color="#10b981"
      />
    </div>
  );
}
```

## Styling

The component uses CSS custom properties for easy customization:

```css
.fitness-card {
    --card-color: #6366f1;
    --progress-color: #10b981;
}
```

### Progress Color Logic

The component automatically calculates progress color based on completion:
- **≥ 80%**: Green (#10b981) - Excellent
- **≥ 50%**: Indigo (#6366f1) - On Track
- **≥ 25%**: Amber (#f59e0b) - Needs Work
- **< 25%**: Red (#ef4444) - Critical

## Integration with EaseMotion CSS

The component leverages EaseMotion CSS utility classes:

- `ease-slide-down` - Smooth slide-down animation for details
- `ease-fade-in` - Fade-in animation for content
- Custom elastic transitions for card interactions

## Demo

Open `demo.html` in a browser to see the component in action with multiple fitness tracker cards.

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## File Structure

```
fitness-tracker-card-elastic-slide-rev/
├── FitnessTrackerCard.jsx    # React component
├── demo.html                  # Live demo
├── style.css                  # Component styling
└── README.md                  # This file
```

## Example Use Cases

- **Fitness Apps**: Daily activity tracking cards
- **Health Dashboards**: Progress monitoring widgets
- **Goal Tracking**: Any goal-based metric display
- **Progress Reports**: Visual progress indicators
- **Dashboard Widgets**: Compact metric displays
