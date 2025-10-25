import { useEffect, useState } from "react";

export default function Weather() {
    // 1) UI state buckets
    const [loading, setLoading] = useState(true); // while fetch is 'in-flight'
    const [error, setError] = useState(null)    // if something goes wrong
    const [weather, setWeather] = useState(null);   // the successful data

    useEffect(() => {
        let cancelled = false; // 1) guard in dev

        async function loadWeather() {
            try {
                setLoading(true);
                setError(null); // set states

                // 2) Get coordinates
                const coords = await new Promise((resolve) => {
                    if (!navigator.geolocation) {
                        // set resolve and return
                        resolve({ latitude: 45.5019, longitude: -73.5674, label: "Montreal (fallback)" });
                        return
                    }
                    navigator.geolocation.getCurrentPosition(
                        (pos) => {
                            const {latitude, longitude } = pos.coords;
                            resolve({ latitude, longitude, label: "Your location" });
                        },
                        () => resolve({ latitude: 45.5019, longitude: -73.5674, label: "Montreal (fallback)" }),
                        { timeout: 3500 }
                    );
                });

                // 3) get weather
                const url = `https://api.open-meteo.com/v1/forecast?latitude=${coords.latitude}&longitude=${coords.longitude}&current_weather=true`;

                // 4) Fetch + parse JSON
                const res = await fetch(url);
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                const json = await res.json();

                // 5) Shape the data for the UI
                const cw = json.current_weather;
                const view = {
                    temp: cw?.temperature ?? 0,
                    wind: cw?.windspeed ?? 0,
                    unit: "celsius", // Open-Meteo default for this endpoint
                    time: cw?.time ?? "",
                    cityLabel: coords.label,
                };

                // 6) respect cancellation flag ( avoid setting state after unmount )
                if (!cancelled) {
                    setWeather(view);
                    setLoading(false);
                }
            } catch (err) {
                if (!cancelled) {
                    setError(err.message || "Unknown error");
                    setLoading(false);
                }
            }
        }
        loadWeather();

        // 7) Cleanup
        return () => {
            cancelled = true;
        };
    }, []);

    return (
        <div className="max-w-xl mx-auto">
            <h1 className="text-3xl font-bold mb-4">Weather</h1>

            {/* 2) Conditional rendering based on state */}
            {loading && <p className="text-gray-300">Loading current weather...</p>}
            {error && (
                <div className="bg-red-900/40 border border-red-700 p-3 rounded">
                    <p className="font-semibold">Error</p>
                    <p className="text-sm text-red-200">{String(error)}</p>
                </div>
            )}
            {weather && (
            <div className="bg-gray-800 rounded-xl p-5 shadow-lg ring-1 ring-white/5">
                <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm text-gray-400">{weather.cityLabel}</p>
                    <p className="text-xs text-gray-400">{weather.time}</p>
                </div>
                <div className="text-right">
                    <p className="text-5xl font-extrabold leading-none">
                    {Math.round(weather.temp)}°
                    <span className="text-lg align-top ml-1">
                        {weather.unit === "celsius" ? "C" : "F"}
                    </span>
                    </p>
                    <p className="text-sm text-gray-300 mt-1">Wind {Math.round(weather.wind)} km/h</p>
                </div>
                </div>
            </div>
            )}
        </div>
    )
}