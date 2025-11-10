import { Component } from '@angular/core';
import Chart from 'chart.js/auto';

@Component({
  selector: 'app-transaction',
  standalone: false,
  templateUrl: './transaction.html',
  styleUrl: './transaction.css'
})
export class Transaction {

  recentTransactions = [
    { id: 1, date: '25 Sep 2025', description: 'ATM Withdrawal', type: 'Debit', amount: -5000, category: 'Withdrawal' },
    { id: 2, date: '24 Sep 2025', description: 'Salary Credit', type: 'Credit', amount: 25000, category: 'Salary' },
    { id: 3, date: '23 Sep 2025', description: 'Online Purchase', type: 'Debit', amount: -1500, category: 'Shopping' },
    { id: 4, date: '22 Sep 2025', description: 'Electricity Bill', type: 'Debit', amount: -2500, category: 'Bills' },
    { id: 5, date: '21 Sep 2025', description: 'Freelance Payment', type: 'Credit', amount: 15000, category: 'Income' }
  ];

  get totalBalance(): number {
    return 125000;
  }

  get totalDeposits(): number {
    return this.recentTransactions
      .filter(t => t.type === 'Credit')
      .reduce((sum, t) => sum + t.amount, 0);
  }

  get totalWithdrawals(): number {
    return Math.abs(this.recentTransactions
      .filter(t => t.type === 'Debit')
      .reduce((sum, t) => sum + t.amount, 0));
  }

  ngAfterViewInit(): void {
    this.createSpendingChart();
    this.createIncomeExpenseChart();
  }

  private createSpendingChart(): void {
    new Chart("spendingChart", {
      type: 'pie',
      data: {
        labels: ['Food & Dining', 'Bills & Utilities', 'Shopping', 'Travel', 'Entertainment'],
        datasets: [{
          data: [5000, 12000, 8000, 4000, 3000],
          backgroundColor: [
            'rgba(26, 35, 126, 0.8)',
            'rgba(255, 171, 0, 0.8)',
            'rgba(76, 175, 80, 0.8)',
            'rgba(244, 67, 54, 0.8)',
            'rgba(103, 58, 183, 0.8)'
          ],
          borderColor: '#ffffff',
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              color: '#bbb5b5ff',
              font: {
                family: "'Inter', sans-serif",
                size: 12
              }
            }
          },
          title: {
            display: true,
            text: 'Spending by Category',
            color: '#bbb5b5ff',
            font: {
              family: "'Inter', sans-serif",
              size: 14,
              weight: 'bold' as const // Fixed: using 'bold' instead of '600'
            }
          }
        }
      }
    });
  }

  private createIncomeExpenseChart(): void {
    const ctx = document.getElementById('incomeExpenseChart') as HTMLCanvasElement;

    new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
        datasets: [
          {
            label: 'Deposits',
            data: [12000, 15000, 10000, 18000, 22000, 20000, 25000, 28000],
            borderColor: '#1a7e24ff',
            backgroundColor: 'rgba(12, 62, 21, 0.1)',
            tension: 0.4,
            fill: true,
            borderWidth: 3
          },
          {
            label: 'Withdrawals',
            data: [8000, 9000, 7000, 12000, 14000, 10000, 13000, 15000],
            borderColor: '#ffab00',
            backgroundColor: 'rgba(84, 62, 18, 0.1)',
            tension: 0.4,
            fill: true,
            borderWidth: 3
          }
        ]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            position: 'top',
            labels: {
              color: '#bbb5b5ff',
              font: {
                family: "'Inter', sans-serif",
                weight: 'bold' // Fixed: using 'bold' instead of numeric weight
              }
            }
          }
        },
        scales: {
          x: {
            ticks: { 
              color: '#f4ebebff',
              font: {
                family: "'Inter', sans-serif"
              }
            },
            grid: { 
              color: 'rgba(0,0,0,0.05)'
            }
          },
          y: {
            ticks: { 
              color: '#f4ebebff',
              font: {
                family: "'Inter', sans-serif"
              }
            },
            grid: { 
              color: 'rgba(240, 234, 234, 0.05)'
            }
          }
        }
      }
    });
  }
}