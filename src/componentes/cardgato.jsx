import React from 'react';

export default function CardGato({ imagem, nome }) {
  const adotar = () => {
    alert(`Parabéns! Você demonstrou interesse em adotar o gato ${nome || 'do Miaumigos'}.`);
  };

  return (
    <div className="card-gato">
      <img 
        src={imagem} 
        alt="Gato para adoção" 
        onError={(event) => {
          event.currentTarget.src = 'https://placekitten.com/300/220';
        }}
      />
      <h3>{nome || 'Amigo Felino'}</h3>
      <button className="btn-adotar" onClick={adotar}>Adotar</button>
    </div>
  );
}