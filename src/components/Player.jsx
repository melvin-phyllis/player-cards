import Card from 'react-bootstrap/Card'
import ListGroup from 'react-bootstrap/ListGroup'

const Player = ({ name, team, nationality, number, age, image }) => (
  <div className="col-sm-6 col-lg-4 col-xl-3">
    <Card className="h-100 shadow-sm border-0">
      <Card.Img
        variant="top"
        src={image}
        alt={name}
        className="object-fit-cover"
        style={{ height: '220px' }}
      />
      <Card.Body>
        <Card.Title className="mb-1">{name}</Card.Title>
        <Card.Subtitle className="text-muted">{team}</Card.Subtitle>
      </Card.Body>
      <ListGroup className="list-group-flush small">
        <ListGroup.Item>
          <span className="text-uppercase text-muted fw-semibold">Nationality</span>
          <div>{nationality}</div>
        </ListGroup.Item>
        <ListGroup.Item className="d-flex justify-content-between">
          <span>Number</span>
          <span className="badge bg-primary">{number}</span>
        </ListGroup.Item>
        <ListGroup.Item className="d-flex justify-content-between">
          <span>Age</span>
          <span>{age} yrs</span>
        </ListGroup.Item>
      </ListGroup>
    </Card>
  </div>
)

Player.defaultProps = {
  name: 'Unknown',
  team: 'N/A',
  nationality: 'N/A',
  number: 0,
  age: 0,
  image: 'https://via.placeholder.com/300x200?text=Player',
}

export default Player
