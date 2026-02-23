import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Table from './Table.jsx'
import ProductGrid from './Grid.jsx'


const sourceURL = "https://fakestoreapi.com/products"

async function fetchElements(){
  const resp = fetch(sourceURL)
  .then(response => response.json())
  .then(data => {console.log(data); return data})
  .catch(error => console.error('Error fetching data:', error));
  return resp;
}

const products = await fetchElements();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Table products={products} />
    <ProductGrid products={products}/>
  </StrictMode>,
)
