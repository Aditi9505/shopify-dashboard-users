import React, { useMemo } from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const customerData = [
  { name: 'Kiara', orders: 1, spent: 979.91, location: 'India', subscribed: false },
  { name: 'Lily', orders: 1, spent: 1414.82, location: 'Jabalpur MP, India', subscribed: false },
  { name: 'Daisy', orders: 2, spent: 3114.13, location: 'India', subscribed: true },
  { name: 'Nia Shah', orders: 1, spent: 541.62, location: 'Jabalpur MP, India', subscribed: true },
  { name: 'Nia Shah', orders: 0, spent: 0, location: 'Manbha MH, India', subscribed: true },
  { name: 'Anisha Jain', orders: 0, spent: 0, location: 'India', subscribed: true },
  { name: 'Gyan', orders: 0, spent: 0, location: 'India', subscribed: true },
  { name: 'Tathya Kailash', orders: 0, spent: 0, location: 'Satna MP, India', subscribed: true },
  { name: 'Anuj S', orders: 1, spent: 543.91, location: 'India', subscribed: true },
  { name: 'Rahul Sharma', orders: 0, spent: 0, location: 'Bhopal MP, India', subscribed: true },
];

export default function Dashboard() {
  const top5Customers = useMemo(() =>
    [...customerData]
      .filter(c => c.spent > 0)
      .sort((a, b) => b.spent - a.spent)
      .slice(0, 5), []
  );

  const totalCustomers = top5Customers.length;
  const totalOrders = top5Customers.reduce((sum, c) => sum + c.orders, 0);
  const totalRevenue = top5Customers.reduce((sum, c) => sum + c.spent, 0);

  const chartData = {
    labels: top5Customers.map(c => c.name),
    datasets: [
      {
        label: 'Amount Spent (₹)',
        data: top5Customers.map(c => c.spent),
        backgroundColor: 'rgba(53, 162, 235, 0.7)',
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: 'Top 5 Customers by Spend' },
    },
  };

  return (
    <div style={{
      maxWidth: 900,
      margin: '2rem auto',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      color: '#333',
      padding: '0 1rem'
    }}>
      <h1 style={{
        textAlign: 'center',
        marginBottom: '2rem',
        fontWeight: '700'
      }}>Shopify Top 5 Customers Insights</h1>

      <div style={{
        display: 'flex',
        justifyContent: 'space-around',
        marginBottom: '3rem',
        fontSize: '1.25rem',
        fontWeight: '600'
      }}>
        <div>Total Customers: <span style={{ color: '#2980b9' }}>{totalCustomers}</span></div>
        <div>Total Orders: <span style={{ color: '#27ae60' }}>{totalOrders}</span></div>
        <div>Total Revenue: <span style={{ color: '#e67e22' }}>₹{totalRevenue.toFixed(2)}</span></div>
      </div>

      <div style={{
        background: 'white',
        padding: '1rem 2rem',
        borderRadius: '10px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)'
      }}>
        <Bar data={chartData} options={chartOptions} />
      </div>

      <h2 style={{
        marginTop: '3rem',
        fontSize: '1.6rem',
        fontWeight: 700,
        borderBottom: '2px solid #2980b9',
        paddingBottom: '0.7rem',
        letterSpacing: '0.5px',
        textAlign: 'center',
        background: 'linear-gradient(to right, #e0f7fa, #fff)',
      }}>
        <span style={{ color: '#2980b9' }}>Top 5 Customers List</span>
      </h2>
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        marginTop: '1.5rem',
        alignItems: 'center'
      }}>
        {top5Customers.map((cust, idx) => (
          <div key={idx} style={{
            background: '#f7fafc',
            boxShadow: '0 2px 8px rgba(41,128,185,0.07)',
            borderRadius: '12px',
            width: '80%',
            maxWidth: 500,
            padding: '1.2rem 2rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '1.15rem',
            fontWeight: 500,
            transition: 'box-shadow 0.3s',
            border: '1px solid #e3e6eb',
            cursor: 'pointer',
          }}>
            <span style={{
              color: '#2980b9',
              fontWeight: 700,
              fontSize: '1.1rem',
              letterSpacing: '0.5px',
            }}>{cust.name}</span>
            <span style={{
              color: '#27ae60',
              fontWeight: 700,
            }}>₹{cust.spent.toFixed(2)}</span>
            <span style={{
              color: '#767676',
              background: '#e0f7fa',
              padding: '4px 14px',
              borderRadius: '30px',
              fontWeight: 600,
              fontSize: '0.95rem',
            }}>Orders: {cust.orders}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
