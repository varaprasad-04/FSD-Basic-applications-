

function Discription() {
  return (
    <>
    <div style={{
      position: 'absolute',
      top: '500px',
      left: '30px',
      width: '300px',
      padding: '20px',
      backgroundColor: 'rgba(0, 0, 0, 0.6)',
      color: 'white',
      borderRadius: '10px',
      zIndex: 1,
    }}>
      <h2 style={{ marginTop: 0 }}>About PRO</h2>
      <p>
        AFTER AFFECTS PRO is a powerful tool for video compositing and motion graphics. 
        It enables creators to bring their visual ideas to life with precision and creativity.
        It is developed by vara prasad 
      </p>
    </div>

     <div style={{
      position: 'absolute',
      top: '30px',
      right: '30px',
      padding: '20px',
      backgroundColor: 'rgba(0, 0, 0, 0.6)',
      color: 'white',
      borderRadius: '10px',
      zIndex: 2
    }}>
      <h3>Login</h3>
      <form>
        <input type="text" placeholder="Username" /><br /><br />
        <input type="password" placeholder="Password" /><br /><br />
        <button type="submit">Submit</button>
      </form>
      </div>
 
  </>
   );
}

export default Discription;
