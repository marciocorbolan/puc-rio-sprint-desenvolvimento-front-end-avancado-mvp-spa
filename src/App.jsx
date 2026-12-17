import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import RotaProtegida from './components/RotaProtegida';
import Cadastro from './pages/Cadastro';
import Campeonato from './pages/Campeonato';
import Inicio from './pages/Inicio';
import Login from './pages/Login';
import MeuCadastro from './pages/MeuCadastro';
import NaoEncontrada from './pages/NaoEncontrada';
import Rodada from './pages/Rodada';
import RodadaAtual from './pages/RodadaAtual';
import Time from './pages/Time';

function App() {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route index element={<Inicio />} />
                <Route path="login" element={<Login />} />
                <Route path="cadastro" element={<Cadastro />} />
                <Route element={<RotaProtegida />}>
                    <Route path="campeonato" element={<Campeonato />} />
                    <Route path="campeonato/rodada" element={<RodadaAtual />} />
                    <Route path="campeonato/rodada/:numero" element={<Rodada />} />
                    <Route path="campeonato/times/:timeId" element={<Time />} />
                    <Route path="meu-cadastro" element={<MeuCadastro />} />
                </Route>
                <Route path="*" element={<NaoEncontrada />} />
            </Route>
        </Routes>
    );
}

export default App;
