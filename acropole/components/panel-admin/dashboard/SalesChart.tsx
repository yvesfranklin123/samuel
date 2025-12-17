'use client';

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler, // Important pour l'effet de remplissage sous la courbe
} from 'chart.js';
import { Line } from 'react-chartjs-2';

// 1. Enregistrement obligatoire des modules Chart.js
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function SalesChart() {
    // 2. Les Données (Axe X = Labels, Lignes = Datasets)
    const data = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        datasets: [
            {
                label: 'Sales', // Ventes
                data: [18, 17, 4, 3, 2, 20, 25, 31, 25, 22, 20, 9],
                borderColor: 'rgb(44, 176, 117)', // Vert
                backgroundColor: 'rgba(44, 176, 117, 0.2)', // Vert transparent
                tension: 0.4, // Courbe arrondie
                fill: true,   // Remplir sous la courbe
            },
            {
                label: 'Visitors', // Visiteurs
                data: [40, 20, 17, 9, 23, 35, 39, 30, 34, 25, 27, 17],
                borderColor: 'rgb(4, 169, 220)', // Bleu
                backgroundColor: 'rgba(4, 169, 220, 0.2)', // Bleu transparent
                tension: 0.4,
                fill: true,
            },
        ],
    };

    // 3. Les Options (Axes, Légende, Responsive)
    const options = {
        responsive: true,
        maintainAspectRatio: false, // Très important pour que le CSS gère la hauteur
        plugins: {
            legend: {
                position: 'top' as const,
            },
            title: {
                display: false, // On masque le titre interne car on a déjà un h5 dans la card
            },
        },
        scales: {
            y: {
                beginAtZero: true, // Commence l'axe Y à 0
                grid: {
                    color: '#f3f3f3', // Lignes de grille légères
                }
            },
            x: {
                grid: {
                    display: false, // Pas de grille verticale pour un look plus propre
                }
            }
        },
        interaction: {
            mode: 'index' as const,
            intersect: false,
        },
    };

    // 4. Le Rendu : IMPORTANT -> définir une height fixe sur le div parent
    return (
        <div style={{ position: 'relative', height: '350px', width: '100%' }}>
            <Line options={options} data={data} />
        </div>
    );
}