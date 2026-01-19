import baristaImg from '../../images/barista.png'
import confectionersImg from '../../images/confectioners.png'
import deliveryImg from '../../images/delivery.png'
import meImg from '../../images/me.jpg'
import inovation from '../../images/inovation.png'
import kachestvo from '../../images/kachestvo.png'
import teamwork from '../../images/teamwork.png'
import zabota from '../../images/zabota.png'
import './Team.css'

const Team = () => {
	const teamMembers = [
		{
			id: 1,
			name: 'Иман Маратов',
			role: 'Основатель и директор',
			description:
				'Страстный предприниматель с любовью к качественным продуктам',
			image: meImg,
		},
		{
			id: 2,
			name: 'Команда кондитеров',
			role: 'Мастера своего дела',
			description: 'Опытные кондитеры, создающие уникальные сладости',
			image: confectionersImg,
		},
		{
			id: 3,
			name: 'Команда бариста',
			role: 'Кофейные эксперты',
			description: 'Профессионалы, готовящие идеальный кофе',
			image: baristaImg,
		},
		{
			id: 4,
			name: 'Служба доставки',
			role: 'Быстрая доставка',
			description: 'Надежная команда, доставляющая ваши заказы вовремя',
			image: deliveryImg,
		},
	]

	return (
		<div className='team'>
			<div className='container'>
				<h1 className='page-title'>Наша команда</h1>

				<section className='team-intro'>
					<p className='team-intro-text'>
						Мы — дружная команда профессионалов, которые работают вместе, чтобы
						сделать ваш опыт покупок незабываемым. Каждый член нашей команды
						вносит вклад в качество продуктов и сервиса SweetNest.
					</p>
				</section>

				<div className='team-grid'>
					{teamMembers.map(member => (
						<div key={member.id} className='team-member'>
							<div className='team-member-image'>
								<img src={member.image} alt={member.name} />
							</div>

							<div className='team-member-info'>
								<h3 className='team-member-name'>{member.name}</h3>
								<p className='team-member-role'>{member.role}</p>
								<p className='team-member-description'>{member.description}</p>
							</div>
						</div>
					))}
				</div>

				<section className='team-values'>
					<h2 className='section-title'>Наши принципы</h2>

					<div className='values-grid'>
						<div className='value-item'>
							<div className='value-icon'>
								<img src={teamwork} alt='' />
							</div>
							<h3>Работа в команде</h3>
							<p>Мы верим в силу совместной работы и поддержки</p>
						</div>

						<div className='value-item'>
							<div className='value-icon'>
								<img src={kachestvo} alt='' />
							</div>
							<h3>Фокус на качестве</h3>
							<p>Качество — наш главный приоритет</p>
						</div>

						<div className='value-item'>
							<div className='value-icon'>
								<img src={inovation} alt='' />
							</div>
							<h3>Инновации</h3>
							<p>Мы постоянно улучшаем наш сервис</p>
						</div>

						<div className='value-item'>
							<div className='value-icon'>
								<img src={zabota} alt='' />
							</div>
							<h3>Забота о клиентах</h3>
							<p>Ваше удовлетворение — наша цель</p>
						</div>
					</div>
				</section>
			</div>
		</div>
	)
}

export default Team
