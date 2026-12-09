import { useEffect } from 'react'
import ItemCard from '../components/ItemCard'
import { useItemStore } from "../store/useItemStore"
import { api } from "../api/api"
import { useState } from 'react'

const ItemsList = () => {
    const {items, getItems} = useItemStore()
    const [stats, setStats] = useState(null)

    useEffect(()=> {
        getItems()
        const load = async () => {
            try {
            const res = await api.getStats()
            setStats(res)
        } catch (error) {
            console.error(error)
        }
        }
        load()
    },[getItems])

    return (
        <div className="container">
            <div className="page-header">
                <h1>Все товары</h1>
            </div>
            <div className="stats">
                <div className="stat-item">
                    <span className="stat-value">{stats?.totalItems ?? 0}</span>
                    <span className="stat-label">Товаров</span>
                </div>
                <div className="stat-item">
                    <span className="stat-value">{stats?.totalBids ?? 0}</span>
                    <span className="stat-label">Ставок</span>
                </div>
                <div className="stat-item">
                    <span className="stat-value">{stats?.activeItems ?? 0}</span>
                    <span className="stat-label">Активных</span>
                </div>
                <div className="stat-item">
                    <span className="stat-value">{stats?.averageItemPrice ?? 0}₽</span>
                    <span className="stat-label">Средняя цена</span>
                </div>
            </div>
            <div className="items-grid" >
                {items.map((item) => 
                    (<ItemCard key={item.id} {...item}/>)
                )}
            </div>
        </div>
    )
}

export default ItemsList
