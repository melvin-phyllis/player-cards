import players from '../controllers/players'
import Player from './Player'

const PlayerList = () => (
  <section className="py-5 bg-light">
    <div className="container">
      <header className="text-center mb-5">
        <h1 className="display-6 fw-semibold">Best Players</h1>
        <p className="text-muted m-0">
          Discover a selection of talents who continue to shape football history.
        </p>
      </header>
      <div className="row g-4">
        {players.map((player) => (
          <Player key={player.name} {...player} />
        ))}
      </div>
    </div>
  </section>
)

export default PlayerList
