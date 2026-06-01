<nav>
    @if (auth()->check())
       <span>{{auth()->user()->name}}</span>
    @else
        <span>utulisateur</span>
        
    @endif

    @guest
        
    <a href="{{route('user.create')}}">S inscrire</a>
    <a href="{{route('login')}}">Se connecter</a>
    @endguest





    @auth
        
     <form action="{{ route('logout') }}" method="POST">
      @csrf
      <button type="submit">Déconnexion</button>
     </form>
    @endauth
</nav>