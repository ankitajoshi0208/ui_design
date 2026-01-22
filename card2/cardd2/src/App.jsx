import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./App.css";

function App() {
  return (
    <>
      <div className="container ">
        <div className="row g-4">
          <div className="col-md-4">
      <div className="card" style={{ width: "100%" }}>
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyemGTXmpj1D8d89Cf2MwnrBZaySwEeZUhzg&s" className="card-img-top" alt="..." />
              <div className="card-body">
                <h5 className="card-title">Forest</h5>
                <p className="card-text">
                  Some quick example text to build on the card title and make up
                  the bulk of the card's content.
                </p>
                <a href="#" className="btn btn-primary">
                  Go somewhere
                </a>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card" style={{ width: "100%" }}>
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2JFyVMUGB2hCmAhFXOdCydqzgsCHd2BAzEA&s" className="card-img-top" alt="..." />
              <div className="card-body">
                <h5 className="card-title">Mountain</h5>
                <p className="card-text">
                  Some quick example text to build on the card title and make up
                  the bulk of the card's content.
                </p>
                <a href="#" className="btn btn-primary">
                  Go somewhere
                </a>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card" style={{ width: "100%" }}>
              <img src="https://images.pexels.com/photos/29641511/pexels-photo-29641511/free-photo-of-winter-landscape-in-anchorage-alaska.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500" className="card-img-top" alt="..." />
              <div className="card-body">
                <h5 className="card-title">Snow</h5>
                <p className="card-text">
                  Some quick example text to build on the card title and make up
                  the bulk of the card's content.
                </p>
                <a href="#" className="btn btn-primary">
                  Go somewhere
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
