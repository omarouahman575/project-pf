<form  method="POST" action="{{route('login.login')}}">  
    @csrf
    login:<input name="email" />
    <br></br>
    password:<input name="password" />
    <br></br>
    <button>Connexion</button>
</form>