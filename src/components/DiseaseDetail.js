import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

function DiseaseDetail() {
  const [disease, setDisease] = useState(null);
  const { slug } = useParams();

  useEffect(() => {
    fetch(`/api/diseases/${slug}`)
      .then(res => res.json())
      .then(data => setDisease(data))
      .catch(error => console.error('Error fetching disease:', error));
  }, [slug]);

  if (!disease) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <h2>{disease.name}</h2>
      <p>{disease.description}</p>
      <h3>Symptoms</h3>
      <ul>
        {disease.symptoms.map((symptom, index) => (
          <li key={index}>{symptom}</li>
        ))}
      </ul>
      <h3>Prevention</h3>
      <ul>
        {disease.prevention.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
      <h3>Treatment</h3>
      <ul>
        {disease.treatment.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default DiseaseDetail;
