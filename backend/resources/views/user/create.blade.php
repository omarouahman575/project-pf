
@if ($errors->any())
    <div style="color: red;">
        <ul>
            @foreach ($errors->all() as $error)
                <li>{{ $error }}</li>
            @endforeach
        </ul>
    </div>
@endif

<form  method="POST" action="{{route('user.store')}}" enctype="multipart/form-data">  
    @csrf
    name:<input name="name" />
    <br></br>
    email:<input name="email" />
    <br></br>
    password:<input name="password" />
    <br></br>
    image:<input name="image" type="file" />
    <button>Ajouter un user</button>
</form>