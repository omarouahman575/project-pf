<table border="1">

    <tr>
        <td>Name</td>
        <td>Email</td>
        <td>Password</td>
    </tr>
    @foreach ($users as $item)
        
     <tr>
        <td>{{ $item->name }}</td>
        <td>{{ $item->email }}</td>
        <td>{{ $item->password }}</td>
        @if ($item->image)
           <td><img src="{{ asset('storage/' . $item->image) }}"  style="max-width: 100%; height: auto; border-radius: 5px; box-shadow: 0 2px 5px rgba(0,0,0,0.2); display: block;">/></td>
        @else

           <td><p>Acun publication</p><td>
            
        @endif
        <td><a href="{{route('user.edit',$item->id)}}">Update</a></td>
     </tr>
    @endforeach

</table>