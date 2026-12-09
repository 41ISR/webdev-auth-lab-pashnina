import { Link } from 'react-router-dom'
import Input from '../components/Input'
import Button from '../components/Button'
import { useNavigate, useParams } from 'react-router'
import { useState } from 'react'
import { useEffect } from 'react'
import { api } from "../api/api"
import { useUserStore } from "../store/useUserStore"
import { getErrorMessage } from "../utils/getErrorMessage"

const ItemDetail = () => {
const { id } = useParams()
const navigate = useNavigate()
const session = useUserStore(state => state.session)
const [item, setItem] = useState(null)
const [isLoading, setIsLoading] = useState(true)
const [error, setError] = useState(null)
const [bids, setBids] = useState([])

const loadBids = async () => {
    try {
        const res = await api.getItemBids(id)
        setBids(res)
    } catch (err) {
        console.error(err)
    }
    
}

const handleBid = async (e) => {
    e.preventDefault()
    setError('')

    const form = e.target
    const amount = Number(form.bidInput.value)

    try {
        await api.createBid({ id, amount })
        form.reset()
        setItem()
        await loadBids()
    } catch (err) {
        setError(getErrorMessage(err))
    }
}

const handleDelete = async () =>{
    try {
        await api.deleteItems(id)
        await loadBids()
        navigate('/')
    } catch (err) {
        setError(getErrorMessage(err))
    }
}

useEffect(() => {
    loadBids()
    api.getItem(id)
        .then((data) => setItem(data))
        .catch((err) => setError(getErrorMessage(err)))
        .finally(() => setIsLoading(false))
}, [id])

if (isLoading) return <div className="container">Загрузка...</div>

const highestBid = bids.length > 0 ? bids[0].amount : null

    if (item) return (
        <div className="container">
            <Link to={'/'}>← Вернуться к списку товаров</Link>

            <div className="item-detail">
                <div className="item-header">
                    <div>
                        <img
                            src="https://via.placeholder.com/600x400?text=Item"
                            alt="Товар"
                            className="item-image-large"
                        />
                    </div>

                    <div className="item-info">
                        <span className="item-status">Активное</span>

                        <h1 className="item-title-large">{item.title}</h1>

                        <div className="item-seller-info">
                            <div className="seller-avatar">{item.name}</div>
                            <div className="seller-details">
                                <div className="seller-name">
                                    {item.name}
                                </div>
                                <div className="seller-date">{new Date(item.createdAt).toLocaleString("ru-RU")}
                                </div>
                            </div>
                        </div>

                        <div className="item-description-full">
                            {item.description}
                        </div>

                        <div className="price-section">
                            <div className="starting-price">Начальная цена:</div>
                            <div className="current-price">{item.price}</div>
                            <div className="highest-bid">
                                Текущая ставка: {highestBid !== null ? `${highestBid} ₽` : "Ставок нет"}
                            </div>

                        { session?.user?.id === item.userId && 
                                (<>
                                <button onClick={handleDelete} className="action-button delete">
                                <span>❌</span>
                                <span>Удалить</span>
                                </button>
                                </>)
                            }

                        {error && <div className="alert alert-error active">{error}</div>}

                            <form className="bid-form" onSubmit={handleBid}>
                                <Input
                                    type="number"
                                    name="bidInput"
                                    className="bid-input"
                                    placeholder="Введите вашу ставку (мин. стоимость + 1 рубль ₽)"
                                    min={highestBid ?? item.price + 1}
                                    step="100"
                                />
                                <Button type="submit" className="btn-bid">
                                    Сделать ставку
                                </Button>
                            </form>
                        </div>
                    </div>
                </div>

                <div className="bids-section">
                    <div className="bids-header">
                        <h2 className="bids-title">История ставок</h2>
                        <span className="bids-count">{bids.length}</span>
                    </div>

                    <div className="bids-list">
                        {bids.map((el, index) => (              
                        <div className="bid-item highest-bid-item">
                            <div key={el.id || index} className={`bid-item ${index === 0 ? 'highest-bid-item' : ''}`}>
                                <div className="bid-avatar">{el.username.slice(0, 2).toUpperCase()}</div>
                                <div className="bid-details">
                                    <span className="bid-username">{el.username}</span>
                                    <span className="bid-time">{el.createdAt}</span>
                                </div>
                                {index === 0 && <span className="highest-badge">🏆 Лидирует</span>}
                            </div>
                            <div className="bid-amount">{el.amount}₽</div>
                        </div>
                        ))}

                    </div>
                </div>
            </div>
        </div>
    )
}

export default ItemDetail
