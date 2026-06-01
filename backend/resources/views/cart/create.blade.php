<form method="POST" action="{{route('carts.index')}}">
    @csrf
    
    <input type="number" name="product_id" placeholder="product_id" required>
    <input type="number" name="user_id" placeholder="user_id" required>
    <input type="number" name="quantity" placeholder="quantity" value="1" required>
    
    <button type="submit">Ajouter</button>
</form>