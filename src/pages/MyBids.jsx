import { useState } from 'react'
import { useEffect } from 'react'
import { api } from "../api/api"
import { Link } from 'react-router-dom'

const MyBids = () => {
const [bids, setBids] = useState([])
const winningCount = bids.filter((bid) => bid.isWinning).length
const totalAmount = bids.reduce((sum, bid) => sum + (bid.amount || 0), 0)

useEffect(()=> {
    const loadBids = async () => {
            try {
                const res = await api.getMyBids()
                setBids(res) 
            } catch (error) {
                console.error(error)
            }
        }
        loadBids()
},[])

    return (
        <div className="container">

            <div className="page-header">
                <h1>Мои ставки</h1>
                <p className="page-subtitle">История ваших ставок на товары</p>
            </div>

            <div className="bids-summary">
                <div className="summary-card">
                    <span className="summary-value">{bids.length}</span>
                    <span className="summary-label">Всего ставок</span>
                </div>
                <div className="summary-card winning">
                    <span className="summary-value">{winningCount}</span>
                    <span className="summary-label">Лидирующих ставок</span>
                </div>
                <div className="summary-card">
                    <span className="summary-value">{totalAmount.toLocaleString('ru-RU')}₽</span>
                    <span className="summary-label">Общая сумма</span>
                </div>
            </div>

            <div className="bids-list">
                {bids.map((bid) => (
                    <div key={bid.id} className={`bid-item ${bid.isWinning ? 'winning' : ''}`}>
                        
                        <div className="bid-item-content">
                            <div className="bid-item-header">
                                <Link to={`/item/${bid.itemId}`} className="bid-item-title">
                                    {bid.itemTitle}
                                </Link>

                                {bid.isWinning ? (
                                    <span className="winning-badge">🏆 Лидирую</span>
                                ) : (
                                    <span className="outbid-badge">Перебита</span>
                                )}
                            </div>
                            
                            <div className="bid-item-meta">
                                <span>⏰ {new Date(bid.createdAt).toLocaleString("ru-RU")}</span>
                            </div>
                        </div>
                        
                        <div className="bid-item-amount">
                            <span className="bid-amount">{bid.amount} ₽</span>
                            <span className="bid-status">Моя ставка</span>
                            
                            {!bid.isWinning && bid.currentHighest && (
                                <div className="current-highest">Текущая: {bid.currentHighest} ₽</div>
                            )}
                        </div>
                    </div>
                ))}
            </div>


        </div>
    )
}

export default MyBids
