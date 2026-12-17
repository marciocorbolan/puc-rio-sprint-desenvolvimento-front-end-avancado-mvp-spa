import SeletorModoDados from './SeletorModoDados';

function Rodape() {
    return (
        <footer className="rodape mt-auto py-3">
            <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
                <span className="small">E-Futebol · MVP de Desenvolvimento Front-end Avançado · PUC-Rio</span>
                <SeletorModoDados />
            </div>
        </footer>
    );
}

export default Rodape;
