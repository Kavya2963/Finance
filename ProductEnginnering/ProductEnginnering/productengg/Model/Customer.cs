namespace ProductEngg.Models;

public class Customer {
    public int Id { get; set; }
    public string Name { get; set; }
    public string Contact { get; set; }
    public decimal Income { get; set; }
    public List<Document> Documents { get; set; }
    public EMIApplication Application { get; set; }
}
