<table border="1">

    <tr>
        <td>Name</td>
        <td>Description</td>
        <td>price</td>
        <td>stock</td>
    </tr>

    @foreach ($products as $item)
        
     <tr>

        <td>{{ $item->title }}</td>
        <td>{{ $item->description }}</td>
        <td>{{ $item->price }}</td>
        <td>{{ $item->stock }}</td>
        @if ($item->image)
           <td><img src="{{ asset('storage/' . $item->image) }}" /></td>
        @else

           <p>Acun image pour produits</p>
            
        @endif
        <td>{{$item->category ? $item->category->name : 'No gategory'}}</td>
     </tr>
    @endforeach

</table>