<form  method="POST" action="{{route('orders.store')}}">  
    @csrf
    <input name="total_price" />
    <br></br>
    <input name="status" />
    <br></br>
    <input name="address" />
    <br></br>
    <button>Ajouter un Order</button>
</form>