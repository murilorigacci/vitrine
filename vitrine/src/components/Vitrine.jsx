import { useEffect, useState } from 'react'
import styles from './Vitrine.module.css'


function Vitrine() {
  const [produtos, setProdutos] = useState([])
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    fetch('https://dummyjson.com/products/category/fragrances')
    .then(res => res.json())
    .then(dados => {
        setProdutos(dados.products)
        setCarregando(false)
    })
    .catch(erro => {
        console.error('Erro ao buscar produtos:', erro)
        setCarregando(false)
    })
  })

  if (carregando) {
    return (
      <div className={styles.loaderContainer}>
        <div className={styles.spinner}></div>
        <p>Carregando catálogo... 📦</p>
      </div>
    )
  }

  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <span className={styles.subtitle}>Tendências 2026</span>
        <h1 className={styles.tituloMain}>Vitrine</h1>
        <div className={styles.linha}></div>
      </header>

      <section className={styles.grid}>
        {produtos.map(item => (
          <div key={item.id} className={styles.card}>
            <div className={styles.imageWrapper}>
              <img src={item.thumbnail} alt={item.title} className={styles.foto} />
            </div>
            
            <div className={styles.info}>
              <h3 className={styles.produtoNome}>{item.title}</h3>
 
              
              <div className={styles.footerCard}>
                <div className={styles.precoContainer}>
                  <span className={styles.cifra}>R$</span>
                  <span className={styles.valor}>{item.price}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>
    </main>
  )
}

export default Vitrine;