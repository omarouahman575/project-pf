
@if ($errors->any())
    <div style="color: red;">
        <ul>
            @foreach ($errors->all() as $error)
                <li>{{ $error }}</li>
            @endforeach
        </ul>
    </div>
@endif
<form  method="POST" action="{{route('products.store')}}" enctype="multipart/form-data">  
    @csrf
    title:<input name="title" />
    <br></br>
    description:<input name="description" />
    <br></br>
    price:<input name="price" />
    <br></br>
    stock:<input name="stock" />
    <br></br>
    image:<input name="image" type="file" />
    <br></br>
    <select name="category_id">
        <option></option>
        @foreach ($categorys as $item)
           <option value="{{$item->id}}">{{$item->name}}</option>
            
        @endforeach
    </select>
    <button>ajouter</button>
</form>