import { useEffect } from 'react';

// Atualiza o título da aba do navegador conforme a página
export function useTituloPagina(titulo) {
    useEffect(() => {
        document.title = titulo ? `${titulo} | E-Futebol` : 'E-Futebol - MVP PUC-Rio';
    }, [titulo]);
}
