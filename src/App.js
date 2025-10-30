import axios from 'axios';
import { useState } from 'react';
import '../node_modules/bootstrap/dist/css/bootstrap.min.css';
import '../node_modules/bootstrap/dist/js/bootstrap.bundle.js';
import './App.css';
import img1 from './images/web_footer_logo._CB462908456_.png';
import img2 from './images/icons8-facebook-50.png';
import img3 from './images/icons8-instagram-64.png';
import img4 from './images/icons8-youtube-94.png';
import img5 from './images/icons8-twitter-48.png';
function App() {
  const [data,setData] = useState([]);
  const getDataFromAPI = () =>{
 
    const options = {
      method: 'GET',
      url: 'https://imdb-top-100-movies.p.rapidapi.com/top100movies',
      headers: {
        'X-RapidAPI-Key': '731e09e0eemsh1ba70b42b69e7fcp18a679jsn057426144e6a',
        'X-RapidAPI-Host': 'imdb-top-100-movies.p.rapidapi.com'
      }
    };

    axios.request(options).then((opt) => {
      // console.log(opt);
      console.log(opt.data[0].image.big_image);
      // console.log(opt.data[0].items[0].description);
      // console.log(opt.data[0]);
      setData(opt.data);
    }).catch((error) =>{
      console.log(error);
    })
  }
  // console.log(data);
  return (
    <div className="App bg-black">
      <>
      <div className='container-fluid '>
        <div className='row'>
          <div className='col-12 p-0'>
          <nav class="navbar navbar-expand-lg ">
  <div class="container-fluid">
    <a class="navbar-brand mx-5" href="https://www.primevideo.com/offers/nonprimehomepage/ref=dvm_pds_amz_in_as_s_b_brand76_mkw_wkKUtxQM-dc?mrntrk=pcrid_75591546818224_slid__pgrid_1209463172295506_pgeo_149333_x__ptid_kwd-75591717297254:loc-90"><img src={img1} className='img-fluid'/></a>
    <button class="navbar-toggler btn-outline-primary " type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarSupportedContent">
      <ul class="navbar-nav mx-auto mb-2 mb-lg-0 fs-4 fw-bold">
      <li class="nav-item dropdown">
          <a class="nav-link dropdown-toggle  text-light" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            HOME
          </a>
          <ul class="dropdown-menu">
            <li><a class="dropdown-item" href="#">ALL</a></li>
            <li><a class="dropdown-item" href="#">MOVIES</a></li>
         
            <li><a class="dropdown-item" href="#">TV SHOWS</a></li>
          </ul>
        </li>
        <li class="nav-item dropdown">
          <a class="nav-link dropdown-toggle  text-light" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            STORE
          </a>
          <ul class="dropdown-menu">
            <li><a class="dropdown-item" href="#">ALL</a></li>
            <li><a class="dropdown-item" href="#">RENTS </a></li>
            
            <li><a class="dropdown-item" href="#">CHANNELS</a></li>
          </ul>
        </li>
      
        <li class="nav-item">
          <a class="nav-link active  text-light" aria-current="page" href="#">LIVE TV</a>
        </li>
        <li class="nav-item">
          <a class="nav-link active  text-light" aria-current="page" href="#">CATEGORIES</a>
        </li>
      </ul>
      <form class="d-flex" role="search">
        <input class="form-control me-5 " type="search" placeholder="Search" aria-label="Search"/>
        <button class="btn btn-outline-primary me-5" type="submit">Search</button>
      </form>
    </div>
  </div>
</nav>
          </div>
        </div>
        <div className='container-fluid  p-0'>
          <div className='row'>
            <div className='col-12 ms-0  back'>
            </div>
         
        
          </div>
        </div>
      </div>
      <div className='container '>
        <div className='row mt-5'>
      <div className='col-12 text-center'>
      <button type='button' className=' btn btn-outline-primary px-5'  onClick={getDataFromAPI}>- MOVIES -</button> 
      </div>
        </div>
      </div>
 

    

  
</>
<section className='container'>
        <div className='row  py-4'>
      

          {data.map((d, key) => {
            return (
              <>

              <div className='col-12 col-md-4 col-lg-3 mt-5 card1 '>
                
                <div class="card  cardbg h-100  text-start bg-primary " key={key}>
                  <img src={d.image} class="card-img-top img-fluid  mx-auto " alt="..." />
                  <div class="card-body bg-black text-light">
                    <p class="card-title text-start "><strong>Title -:</strong> {d.title} </p>
                    <p class="card-text text-start "><strong>Rating -:</strong>{d.rating} </p>
                    <p class="card-text text-start "><strong>ID -:</strong>{d.id} </p>
                    <p class="card-text text-start "><strong>Description -:</strong>{d.description} </p>
                    <a href="#" class="btn btn-outline-primary">READ MORE</a>
                  </div>
                </div>

              </div>


</>

      );
      }
      )}

    </div >
    <div className='container footer'>
  <div className='row text-center mt-5'>
    <hr></hr>
    <div className='col-12 '>
  <a href='https://www.primevideo.com/offers/nonprimehomepage/ref=dvm_pds_amz_in_as_s_b_brand76_mkw_wkKUtxQM-dc?mrntrk=pcrid_75591546818224_slid__pgrid_1209463172295506_pgeo_149333_x__ptid_kwd-75591717297254:loc-90'><img src={img1} className='img-fluid '/></a>
</div>
<div className='col-12 col-md-2 mt-5 mx-4'>
<a href='#'><img src={img2} className='img-fluid h-50 '/></a>
</div>
<div className='col-12 col-md-3 '>
<button class="btn btn-outline-primary arif8 px-5" type="submit">SUBSCRIPTION</button>
</div>
<div className='col-12 col-md-2  arif2  text-light'>
<a href='https://www.instagram.com/amazonprime/'><img src={img3} className='img-fluid h-50 '/></a>
<h5 >Instagram</h5>
</div>
<div className='col-12 col-md-2  arif3  text-light'>
<a href='https://www.youtube.com/@amazon'><img src={img4} className='img-fluid h-50 '/></a>
<h5 >Youtube</h5>
</div>
<div className='col-12 col-md-2  arif4  text-light'>
<a href='https://twitter.com/primevideo'><img src={img5} className='img-fluid h-50 '/></a>
<h5 >Twitter</h5>
</div>
<div className='col-12 col-md-2 arif5   text-center text-primary'>
<a href='#' className='text-decoration-none' ><p>Terms and Privacy Notice</p></a>

</div>
<div className='col-12 col-md-2 arif6   text-center text-primary'>
<a href='#' className='text-decoration-none' ><p>Send us feedback</p></a>
</div>
<div className='col-12 col-md-2 arif7   text-center text-primary'>
<a href='#' className='text-decoration-none' ><p>Help</p></a>

</div>
<div className='col-12 text-center'>
&copy; 1996-2023, Amazon.com, Inc. or its affiliates
</div>
  </div>
</div>
    </section > 
     
     
    </div>


  );
}

export default App;