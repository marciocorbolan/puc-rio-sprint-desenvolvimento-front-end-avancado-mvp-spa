import { useId, useState } from 'react';

// Dica exibida ao passar o mouse ou focar com o teclado (sem depender do JavaScript do Bootstrap)
function Tooltip({ texto, posicao = 'cima', children }) {
    const [visivel, setVisivel] = useState(false);
    const id = useId();

    return (
        <span
            className="tooltip-envoltorio"
            onMouseEnter={() => setVisivel(true)}
            onMouseLeave={() => setVisivel(false)}
            onFocus={() => setVisivel(true)}
            onBlur={() => setVisivel(false)}
            aria-describedby={visivel ? id : undefined}
        >
            {children}
            {visivel && (
                <span id={id} role="tooltip" className={`tooltip-balao tooltip-${posicao}`}>{texto}</span>
            )}
        </span>
    );
}

export default Tooltip;
