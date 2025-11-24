import { useState } from 'react';
import SearchBox from './SearchBox';
import WeatherBox from './WeatherBox';

export default function WeatherApp() {
    let [W_Info, setW_Info] = useState(null);

    function handleInfo(result) {
        setW_Info(result);
    }

    return (
        <div>
            <h2>Weather App</h2>
            <SearchBox updateInfo={handleInfo} />
            {!W_Info ? (<p style={{ color: "#666" }}>Search for a city to view weather.</p>) :
                (<WeatherBox info={W_Info} />)}
        </div>
    );
}
