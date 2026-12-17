import { useState } from 'react';

// Escudo do time; sem imagem (ou se ela falhar) mostra um círculo com a sigla
function EscudoTime({ time, tamanho = 32 }) {
    const [falhou, setFalhou] = useState(false);
    const estilo = { width: tamanho, height: tamanho };

    if (!time?.escudo || falhou) {
        return (
            <span className="escudo-sigla" style={{ ...estilo, fontSize: tamanho * 0.32 }} aria-hidden="true">
                {time?.sigla || '?'}
            </span>
        );
    }

    return (
        <img
            src={time.escudo}
            alt={`Escudo do ${time.nome_popular}`}
            className="escudo-time"
            style={estilo}
            loading="lazy"
            onError={() => setFalhou(true)}
        />
    );
}

export default EscudoTime;
