import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import './SearchBox.css';
import { useState } from 'react';

export default function SearchBox({ updateInfo }) {
    let [city, setCity] = useState("");
    let [isLoading, setIsLoading] = useState(false);
    let [error, setError] = useState(null);

    const API_URL = "http://localhost:8080/api/weather";

    let getWeather = async () => {
        const q = city.trim();
        if (!q || q.length < 2) {
            setError("Please enter at least 2 characters");
            return;
        }

        setIsLoading(true);
        setError(null);

        try {
            const resp = await fetch(`${API_URL}?q=${encodeURIComponent(q)}`);

            if (!resp.ok) {
                const err = await resp.json().catch(() => ({ message: 'Unknown error' }));
                throw new Error(
                    err?.error?.message || 'Failed to fetch'
                );
            }

            const jsonResp = await resp.json();

            const result = {
                city: jsonResp.city || q,
                temp: jsonResp.temp ?? null,
                temp_min: jsonResp.temp_min ?? null,
                temp_max: jsonResp.temp_max ?? null,
                feelsLike: jsonResp.feelsLike ?? null,
                weather: jsonResp.weather ?? null,
                fetchedAt: jsonResp.fetchedAt ?? null,
                source: jsonResp.source ?? 'api'
            };

            updateInfo(result);
            setCity("");

        } catch (err) {
            setError(err.message || "No Place Found");
            updateInfo({ city: "No Place Found" });
        } finally {
            setIsLoading(false);
        }
    };

    function handleChange(event) {
        setCity(event.target.value);
    }

    function handleSubmit(event) {
        event.preventDefault();
        getWeather();
    }

    return (
        <div className='SearchBox'>
            <form onSubmit={handleSubmit}>
                <TextField
                    id="textbox"
                    label="City"
                    variant="outlined"
                    onChange={handleChange}
                    value={city}
                    focused
                />
                <br /><br />

                {isLoading && (
                    <div style={{ marginTop: 8 }}>
                        Loading...
                    </div>
                )}

                {error && (
                    <div
                        role="alert"
                        style={{ color: "#b00020", marginTop: 8 }}
                    >
                        {error}
                    </div>
                )}

                <Button variant='contained' type='submit'>
                    Search
                </Button>
            </form>
        </div>
    );
}
