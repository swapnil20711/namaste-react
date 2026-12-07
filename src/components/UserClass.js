import React from "react";
class UserClass extends React.Component {
  constructor(props) {
    // console.log("UserClass contructor called for "+props.name)
    super(props);
    this.state = {
      count : 0,
      userInfo:{
        name:"Dummy",
        location:"Default",
        // avatar_url:"http://dummy-photo.com"
      }
    }
  }
  async componentDidMount(){
    // console.log("User class componentDidMount for "+this.props.name)
    // call api here
    // const data = await fetch("https://api.github.com/users/swapnil20711")
    // const json = await data.json();

    //  console.log('Component Did Mount')

    // this.setState({
    //   userInfo:json
    // })
    // console.log(json)
    // this.timer = setInterval(() => {
    //   console.log("Namaste react")
    // }, 1000);
  }

  componentDidUpdate(prevProps,prevState){
    if(this.state.count!==prevState.count){

    }
    
    // console.log('Component Did Update')
  }

  componentWillUnmount(){
    clearInterval(this.timer);
    // console.log('componentWillUnmount called')
  }
  render() {
    // console.log('Render called')
    const {name,location,login,avatar_url} = this.state.userInfo;
    const {count} = this.state;
    // debugger;
    // console.log("UserClass render called for "+name)
    return (
      <div className="user-card">
        {/* <h1>Count: {count}</h1>
        <button onClick={()=>{
          this.setState(prevState=>({
            count:prevState.count+1
          }))
        }}>Count Increase</button>   */}
        <img src={avatar_url}></img>
        <h2>Name : {name}</h2>
        <h3>Location : {location}</h3>
        <h4>Contact : @{login}</h4>
      </div>
    );
  }
}

export default UserClass
