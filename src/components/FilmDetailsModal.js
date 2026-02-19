import React, { useState, useEffect } from 'react';
import { filmsAPI } from '../services/api';

function FilmDetailsModal({ filmId, onClose }) {
  const [film, setFilm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchFilmDetails();
  }, [filmId]);

  const fetchFilmDetails = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await filmsAPI.getFilmDetails(filmId);
      setFilm(response.data);
    } catch (err) {
      setError('Failed to load film details');
      console.error('Error fetching film details:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Film Details</h2>
          <button className="modal-close" onClick={onClose}>
            &times;
          </button>
        </div>

        {loading && <div className="loading">Loading...</div>}

        {error && <div className="error">{error}</div>}

        {film && !loading && (
          <div>
            <h3 style={{ color: '#2c3e50', marginBottom: '1rem' }}>{film.title}</h3>

            <div style={{ marginBottom: '1rem' }}>
              <strong>Description:</strong>
              <p>{film.description || 'No description available'}</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
              <div>
                <strong>Release Year:</strong> {film.release_year || 'N/A'}
              </div>
              <div>
                <strong>Rating:</strong> {film.rating || 'NR'}
              </div>
              <div>
                <strong>Length:</strong> {film.length ? `${film.length} mins` : 'N/A'}
              </div>
              <div>
                <strong>Language:</strong> {film.language || 'N/A'}
              </div>
              <div>
                <strong>Rental Rate:</strong> ${film.rental_rate}/day
              </div>
              <div>
                <strong>Rental Duration:</strong> {film.rental_duration} days
              </div>
              <div>
                <strong>Replacement Cost:</strong> ${film.replacement_cost}
              </div>
              <div>
                <strong>Total Rentals:</strong> {film.rental_count || 0}
              </div>
            </div>

            {film.categories && film.categories.length > 0 && (
              <div style={{ marginBottom: '1rem' }}>
                <strong>Categories:</strong>{' '}
                {film.categories.map(cat => cat.name).join(', ')}
              </div>
            )}

            {film.actors && film.actors.length > 0 && (
              <div style={{ marginBottom: '1rem' }}>
                <strong>Starring:</strong>
                <div style={{ marginTop: '0.5rem', display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {film.actors.map(actor => (
                    <span
                      key={actor.actor_id}
                      style={{
                        padding: '0.25rem 0.75rem',
                        backgroundColor: '#ecf0f1',
                        borderRadius: '4px',
                        fontSize: '0.875rem'
                      }}
                    >
                      {actor.name}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div style={{ marginTop: '1rem', padding: '1rem', backgroundColor: '#ecf0f1', borderRadius: '4px' }}>
              <div><strong>Availability:</strong></div>
              <div style={{ marginTop: '0.5rem' }}>
                {film.available_copies > 0 ? (
                  <span style={{ color: '#27ae60', fontWeight: '600' }}>
                    {film.available_copies} of {film.total_copies} copies available
                  </span>
                ) : (
                  <span style={{ color: '#e74c3c', fontWeight: '600' }}>
                    Currently unavailable (0 of {film.total_copies} copies available)
                  </span>
                )}
              </div>
            </div>

            {film.special_features && (
              <div style={{ marginTop: '1rem' }}>
                <strong>Special Features:</strong> {film.special_features}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default FilmDetailsModal;
