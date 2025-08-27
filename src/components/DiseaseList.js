import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function DiseaseList() {
  const [diseases, setDiseases] = useState([]);

  useEffect(() => {
    fetch('/api/diseases')
      .then(res => res.json())
      .then(data => setDiseases(data))
      .catch(error => console.error('Error fetching diseases:', error));
  }, []);

  return (
    <div>
      <h2>Disease Awareness</h2>
      <ul>
        {diseases.map(disease => (
          <li key={disease.id}>
            <Link to={`/diseases/${disease.slug}`}>{disease.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default DiseaseList;
