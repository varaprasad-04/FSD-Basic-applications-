import './Index.css';
function Background(){
    return(
         <div className="app-container">
      
        <video autoPlay loop muted playsInline className="background-video">
            <source src="/bgvideo.mp4" type="video/mp4" />
            Your browser does not support the video tag.
        </video>
      </div>

        );
}
export default Background