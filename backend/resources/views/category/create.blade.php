<form  method="POST" action="{{route('categorys.store')}}">  
    @csrf
    name:<input name="name" />
    <br></br>
    
    <button>Ajouter</button>
</form>