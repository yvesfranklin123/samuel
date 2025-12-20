'use client';

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

// Enregistrement des composants nécessaires pour Chart.js
ChartJS.register(ArcElement, Tooltip, Legend);

export default function RevenueChart() {
    const data = {
        labels: ['US', 'Europe', 'Asia'],
        datasets: [
            {
                label: 'Revenue Source',
                data: [12, 19, 3],
                backgroundColor: [
                    'rgba(44, 176, 117, 0.8)', // Vert (Thème Nest)
                    'rgba(4, 169, 220, 0.8)',   // Bleu
                    'rgba(255, 206, 86, 0.8)',  // Jaune
                ],
                borderColor: [
                    'rgba(44, 176, 117, 1)',
                    'rgba(4, 169, 220, 1)',
                    'rgba(255, 206, 86, 1)',
                ],
                borderWidth: 1,
            },
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom' as const, // Place la légende en bas pour un meilleur rendu
                labels: {
                    usePointStyle: true,
                    padding: 20,
                }
            },
        },
    };

    return (
        <div style={{ height: '250px', width: '100%', position: 'relative' }}>
            <Doughnut data={data} options={options} />
        </div>
    );
}