import React, { useEffect, useState } from "react";
import PublicResults from "../components/PublicResults";
import { API } from "../api";
import axios from "axios";

export default function ResultsPage() {
  const [loading, setLoading] = useState(true);
  const [results, setResults] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchResults() {
      try {
        const res = await axios.get(`${API}/results`); // Adjust if needed
        // axios throws on non-2xx status, so no need to check res.ok

        const data = res.data.payload || res.data; // Adjust depending on your API response shape
        console.log("winners data:", data);
        console.log("winners res.data.payload:", res.data.payload);
        console.log("res.data:", res.data);

        // Format results
        const formatted = data.map((result) => ({
          id: result._id,
          eventName: result.eventName,
          totalApplicants: result.totalApplicants,
          winners: (result.selectedStartups || []).map((startup) => ({
            id: startup._id || startup.id,
            name: startup.startupName || startup.name || "",
            tag:
              result.tags && result.tags.get
                ? result.tags.get(startup._id)
                : (result.tags ? result.tags[startup._id] : "") || "", // handle Map or plain object
          })),
          notes: result.notes,
          publishedAt: result.publishedAt,
        }));

        setResults(formatted);
      } catch (err) {
        console.error("Error fetching results:", err);
        setError(err.message || "Failed to fetch results");
      } finally {
        setLoading(false);
      }
    }

    fetchResults();
  }, []);

  if (loading) return <p>Loading results...</p>;
  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;

  return (
    <div>
      {results.length === 0 ? (
        <p>No results published yet.</p>
      ) : (
        results.map((result) => (
          <div key={result.id} style={{ marginBottom: "2rem" }}>
            <h2>{result.eventName}</h2>
            <p>Total Applicants: {result.totalApplicants}</p>

            <PublicResults winners={result.winners} />
            <WinnerSpotlight
              winners={result.winners.filter((w) => w.tag === "Winner")}
            />

            {result.notes && (
              <p>
                <strong>Notes:</strong> {result.notes}
              </p>
            )}
            <small>
              Published: {new Date(result.publishedAt).toLocaleDateString()}
            </small>
          </div>
        ))
      )}
    </div>
  );
}
