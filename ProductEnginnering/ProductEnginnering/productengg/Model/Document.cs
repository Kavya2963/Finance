namespace ProductEngg.Models;

public class Document {
    public int Id { get; set; }
    public string Type { get; set; }
    public string FilePath { get; set; }
    public int CustomerId { get; set; }
}
