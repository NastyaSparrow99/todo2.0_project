const AboutPage = ({ tasks }) => {
  const totalTasks = tasks.length
  const doneTasks = tasks.filter((task) => task.isDone).length
  const activeTasks = totalTasks - doneTasks

  return (
    <section className="about-page">
      <div className="about-card">
        <h1 className="about-card__title">Обо мне</h1>

        <p className="about-card__text">
          Я твой помощник в выполнении ежедневных задач! Не забывай заполнять меня и достигать свои цели!
        </p>
        <img
           className="about-card__image"
           src="/Image.png"
           alt="Stiker"
           />

        <div className="about-stats">
          <div className="about-stats__item">
            <span>Всего</span>
            <strong>{totalTasks}</strong>
          </div>

          <div className="about-stats__item">
            <span>Выполнено</span>
            <strong>{doneTasks}</strong>
          </div>

          <div className="about-stats__item">
            <span>Активно</span>
            <strong>{activeTasks}</strong>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutPage