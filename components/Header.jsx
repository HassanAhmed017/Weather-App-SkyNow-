import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import dropdownArrow from "../src/assets/icon-dropdown.svg";
import settings from "../src/assets/icon-units.svg";
import logoPreview from "../src/assets/logo-removebg-preview.png";
import "../styles/header.css";

function UnitsOptionGroup({ label, metricLabel, imperialLabel, units, setUnits }) {
  return (
    <DropdownMenuGroup>
      <DropdownMenuLabel className="header-dropdown-label">{label}</DropdownMenuLabel>
      <DropdownMenuRadioGroup value={units} onValueChange={setUnits}>
        <DropdownMenuRadioItem value="metric" className="header-unit-item">
          {metricLabel}
        </DropdownMenuRadioItem>
        <DropdownMenuRadioItem value="imperial" className="header-unit-item">
          {imperialLabel}
        </DropdownMenuRadioItem>
      </DropdownMenuRadioGroup>
    </DropdownMenuGroup>
  );
}

const Header = ({ units, setUnits }) => {
  return (
    <header>
      <img className="header-logo" src={logoPreview} alt="SkyNow logo" />
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            className="bg-[var(--weather-bg-surface)] text-[var(--weather-text-primary)] border border-transparent hover:bg-[var(--weather-bg-surface)] hover:text-[var(--weather-text-primary)] hover:border-[var(--weather-border-subtle)] focus:bg-[var(--weather-bg-surface)] focus:text-[var(--weather-text-primary)] focus:border-transparent"
          >
            <img src={settings} alt="Settings" className="ml-2" />
            units
            <img src={dropdownArrow} alt="Dropdown arrow" className="ml-2" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="header-dropdown-content bg-[var(--weather-bg-surface)] text-[var(--weather-text-primary)]">
          <UnitsOptionGroup
            label="Temperature"
            metricLabel="Celsius (°C)"
            imperialLabel="Fahrenheit (°F)"
            units={units}
            setUnits={setUnits}
          />
          <DropdownMenuSeparator className="header-dropdown-separator" />
          <UnitsOptionGroup
            label="Wind speed"
            metricLabel="Km/h"
            imperialLabel="mph"
            units={units}
            setUnits={setUnits}
          />
          <DropdownMenuSeparator className="header-dropdown-separator" />
          <UnitsOptionGroup
            label="Precipitation"
            metricLabel="Millimeters (mm)"
            imperialLabel="Inches (in)"
            units={units}
            setUnits={setUnits}
          />
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
};

export default Header;
