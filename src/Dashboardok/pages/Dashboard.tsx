// src/pages/Dashboard.tsx

import React from 'react';
import { Map, TrendingUp } from 'lucide-react'; // Ícones para os novos componentes

// Importando o componente que você já tinha
import ConditionsCard from '../components/ConditionsCard.tsx';

// Adicionando a importação dos novos componentes que você criou
import NotificationsCard, { NotificationData } from '../components/NotificationsCard.tsx';
import StatCard from '../components/StatCard.tsx';


// --- Dados de Exemplo (Simulando o que virá da API no futuro) ---
const mockNotifications: NotificationData[] = [
  { id: 1, type: 'success', title: 'Área Liberada', text: 'Zona Norte está liberada para pesca hoje', tag: 'Novo' },
  { id: 2, type: 'warning', title: 'Atenção ao Limite', text: 'Você atingiu 70% do limite mensal de robalos', tag: 'Importante' },
];

const mockStats = {
  fishCount: 28,
  percentageChange: '+12%',
  kmNavigated: 156,
};
// --- Fim dos Dados de Exemplo ---


// Seu componente WelcomeMessage (sem alterações)
const WelcomeMessage: React.FC<{ userName: string }> = ({ userName }) => {
  return (
    <div className="mb-8">
      <h2 className="text-3xl font-bold text-gray-800">Bem-vindo, {userName}!</h2>
      <p className="text-gray-500 mt-1">Acompanhe as condições e suas estatísticas</p>
    </div>
  );
};


// Seu componente Dashboard (com as novas seções adicionadas)
const Dashboard: React.FC = () => {
  return (
    // Adicionei space-y-8 para criar um espaçamento vertical entre os cards
    // e aumentei a largura máxima para max-w-5xl para ficar mais parecido com a imagem.
    <main className="p-4 sm:p-6 lg:p-8 w-full max-w-5xl mx-auto space-y-8">
      <WelcomeMessage userName="Pescador" />
      <ConditionsCard />

      {/* --- INÍCIO DAS NOVAS SEÇÕES --- */}

      {/* Card de Notificações */}
      <NotificationsCard notifications={mockNotifications} />
      
      {/* Grid de Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <StatCard
          title="Peixes Este Mês"
          value={String(mockStats.fishCount)}
          description={
            <span className="flex items-center gap-1 text-green-600">
              <TrendingUp size={16} />
              {mockStats.percentageChange} que o mês anterior
            </span>
          }
        />
        <StatCard
          title="Km Navegados"
          value={`${mockStats.kmNavigated} km`}
          description="Neste mês"
        />
      </div>

      {/* Botão de Ação Principal */}
      <button className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
        <Map size={20} />
        Ver Mapa de Zonas
      </button>

      {/* --- FIM DAS NOVAS SEÇÕES --- */}
    </main>
  );
};

export default Dashboard;